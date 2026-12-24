---
title: Encryption and key management
---

# Encryption and key management

Turning encryption on is easy. The hard part is deciding who controls each key, who else may use it, and what happens when it changes or expires.

**The rule:** start with the simplest managed option, and move to a harder one only when a stated requirement forces it.

## How a KMS key protects data

AWS Key Management Service (KMS) rarely encrypts your files itself. A service asks KMS for a **data key**, encrypts the data with it, and stores the data key next to the data, encrypted under your **KMS key**. This is envelope encryption. Reading the data means asking KMS to decrypt the data key, so permission on the KMS key decides who can read.

Three kinds of change get mixed up:

- **Rotation** gives the KMS key new material for future use. The old material stays, so old data still opens. The key ID and ARN (its full AWS identifier) don't change, and nothing is re-encrypted.
- **Manual rotation** means creating a different KMS key and pointing an alias (a friendly name) at it. The ARN changes, and the old key must stay enabled for old data.
- **Re-encryption** rewrites the data under another key. Only this helps after a data key leaks.

Automatic rotation covers symmetric customer managed keys whose material KMS created. If you imported the material, import the new material and start an on-demand rotation. You have to schedule that yourself.

## Sharing a key across accounts

A caller in another account needs two permissions: the **key policy** in the owner's account and an **IAM policy** in its own. One without the other fails.

You can edit the policy of a customer managed key. You can't edit the policy of an AWS managed key, such as `aws/ebs`.

**Example.** A production account has EBS snapshots encrypted under `aws/ebs`. A backup account must copy them, and production may not create extra copies.

1. Production associates a customer managed key with each snapshot. This adds a second way in and re-encrypts nothing.
2. The key policy allows the backup account, and the backup role's IAM policy allows the key.
3. Production shares the snapshot, and the backup account copies it using the associated key.

The backup account must copy before it creates a volume, because creating one from the original still needs the original key. If production may make copies, sharing a copy made under a customer managed key also works.

For many accounts, AWS Resource Access Manager (RAM) can share the key with a whole organization. Callers still need their IAM policy.

## Using a key in two Regions

A normal KMS key works in one Region. **Multi-Region keys** are related keys with the same key ID and material, so either can decrypt what the other encrypted, with no call to the other Region.

An existing single-Region key can't be converted: create a multi-Region key, replicate it, and re-encrypt the old data. Key policies, grants and aliases are separate in each Region. AWS says single-Region keys suit most needs.

## Choosing where keys live

A hardware security module (HSM) is a device that holds keys and does the cryptography inside it.

| Option | Choose it when | What you take on |
|---|---|---|
| Standard KMS key | Nothing in the requirement rules it out | Least work |
| Imported key material | You must show that you control the original material | Keeping a copy, and starting rotations |
| CloudHSM key store | Keys must sit in a single-tenant HSM you control, and AWS services must still use them | A cluster to run. No automatic rotation, multi-Region keys or KMS service level agreement |
| External key store | Keys must stay outside AWS | Running the external key system |
| CloudHSM directly | The application needs an HSM interface such as PKCS #11, for example Oracle TDE on EC2 | The cluster and the application integration |

Imported material sits in the shared KMS fleet, not in dedicated hardware. An external store isn't a security upgrade: AWS considers all the options equally secure.

You decide how many HSMs a CloudHSM cluster has. A key store needs two active ones in different Availability Zones to create keys. For an application that keeps generating keys it can't lose, AWS recommends at least three across zones, because periodic backups can miss a new key.

## Certificates that renew themselves

With AWS Certificate Manager (ACM), ask who holds the private key and who renews.

- **ACM certificate on a load balancer or CloudFront:** ACM holds the key and renews. CloudFront needs the certificate in `us-east-1`.
- **Exportable public certificate:** ACM creates the key and renews, but you deploy each renewal to your servers.
- **ACME**, a standard protocol for automating certificates: a client such as Certbot creates the key on your host and renews. ACM never sees the key. You can't attach these certificates to a load balancer.
- **Imported certificate:** you renew it.
- **AWS Private CA:** for internal use. Public browsers don't trust it.

One team can own a private certificate authority (CA) and share it through RAM. Workload accounts then request certificates **through ACM**, which renews them. Certificates made with the Private CA `IssueCertificate` API are not renewed by ACM.

## Preparing for quantum computers

An attacker can record traffic today and decrypt it once quantum computers can. So protect long-lived secrets in transit first. Data at rest under symmetric KMS keys already resists this.

- **ML-KEM** lets two parties agree on a secret, so use it for confidentiality. With a KMS key you call `Encapsulate` and `Decapsulate`, not `Encrypt`.
- **ML-DSA** signs, so use it for firmware and other things that must be verified for years. It hides nothing. KMS accepts raw messages up to 4 KB; for larger ones, compute a digest called mu yourself and sign that.
- **Load balancers:** choose a security policy with `PQ` in its name. An Application Load Balancer uses post-quantum key exchange only on TLS 1.3 connections. If the policy also allows TLS 1.2, older clients connect without that protection.

## How to recognize it

- **"Decrypt in either Region without a cross-Region call"**: a multi-Region key, plus re-encryption if data already exists.
- **"Single-tenant HSM" with EBS or RDS**: a CloudHSM key store.
- **"Keys must never be stored in AWS"**: an external key store.
- **"Private key must never leave our servers"** and automatic renewal: ACME.
- **"Must stay confidential for decades"**: ML-KEM or a post-quantum TLS policy.
- **"Devices verify offline for years"**: ML-DSA.

Be suspicious of an option that is stricter than the requirement.

## Official documentation

- [Rotate KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)
- [Key access for other accounts](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html)
- [Sharing KMS keys through AWS RAM](https://docs.aws.amazon.com/kms/latest/developerguide/key-sharing-ram.html)
- [Associated KMS keys for EBS snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/associated-kms-keys.html)
- [Multi-Region keys](https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html)
- [Choosing a key store](https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html)
- [CloudHSM cluster best practices](https://docs.aws.amazon.com/cloudhsm/latest/userguide/bp-cluster-management.html)
- [ACM certificates with ACME](https://docs.aws.amazon.com/acm/latest/userguide/acm-acme.html)
- [ACM managed renewal](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html)
- [Sharing a private CA](https://docs.aws.amazon.com/privateca/latest/userguide/pca-ram.html)
- [Post-quantum keys in KMS](https://docs.aws.amazon.com/kms/latest/developerguide/pqkeys.html)
- [Load balancer security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html)
