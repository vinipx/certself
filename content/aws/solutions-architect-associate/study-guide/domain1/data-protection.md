---
title: Protecting data
---

# Protecting data

Data can go wrong in four ways: the wrong person reads it, someone deletes it, someone keeps it too long, or nobody can prove it was handled properly. Each needs a different control. Many wrong answers are good controls aimed at a different problem.

**The rule: name the threat first, then pick the control.** Encryption decides who can read data. It doesn't stop anyone from deleting it.

## Match the control to the threat

| You need to | Use | It does not |
|---|---|---|
| Find which S3 buckets hold personal data | Amazon Macie | Hide or block what it finds |
| Keep every bucket private, now and later | S3 Block Public Access on the account, all four settings | Decide which of your own users get in |
| Limit analysts to certain rows and columns | AWS Lake Formation data filters | Control writes: filters apply to reads |
| Undo an overwrite or delete | S3 Versioning (off by default) | Stop someone from deleting a version |
| Stop everyone deleting before a fixed date | S3 Object Lock, compliance mode | Delete the data when the date arrives |
| Remove old data on schedule | S3 Lifecycle rules | Copy data to another bucket |
| Keep backups safe from a hijacked account | AWS Backup copy in another account, with Vault Lock | Become permanent at once: in compliance mode the lock can still be removed during a grace period of at least three days |
| Show an auditor AWS's own reports | AWS Artifact | Prove that your workload is compliant |

## Choose who controls the key

AWS Key Management Service (KMS) stores encryption keys and checks permission each time one is used. There are three types of key:

- **AWS owned:** free, but outside your account. You can't audit its use.
- **AWS managed:** in your account and visible in CloudTrail, the log of API calls. You can read its policy but not change it. It rotates yearly.
- **Customer managed:** you write the policy, set the rotation, and can disable the key. It has a monthly fee.

If the requirement is only "encrypted", S3 already does that for new objects. If it says *control the policy*, *disable*, *custom rotation* or *share with another account*, you need a customer managed key.

Rotation adds new key material and keeps the old, so the key ID stays the same and old data still opens. Automatic rotation needs a symmetric key (one key both encrypts and decrypts) with material that KMS generated.

If a rule demands a hardware security module (HSM) used by you alone, the standard KMS store doesn't fit, because its hardware is shared. An AWS CloudHSM key store keeps the keys in your own HSM cluster, while EBS, RDS and other services still use them through KMS.

## Example: sharing an encrypted file

Account A has a report in S3, encrypted with a customer managed key. A role in account B must read it. The bucket policy allows the role, and the role's IAM policy allows `s3:GetObject`. The read still fails with "access denied".

S3 permission opens the bucket, not the key. Two more permissions are needed.

1. In account A, the **key policy** allows the role from account B:

```json
{
  "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::222222222222:role/report-reader" },
  "Action": "kms:Decrypt",
  "Resource": "*"
}
```

2. In account B, the role's **IAM policy** allows `kms:Decrypt` on that key.

One side without the other isn't enough. With an AWS managed key this can't work at all, because nobody can edit its policy.

## Encrypt data in transit

AWS Certificate Manager (ACM) supplies the certificates that HTTPS relies on. Two facts settle most questions:

- **Certificates belong to one Region.** A load balancer needs one in its own Region. CloudFront accepts ACM certificates only from us-east-1.
- **ACM doesn't renew certificates you imported.** Request a public certificate from ACM, validate it with a DNS record, and leave the record in place. ACM renews it while an AWS service uses it.

Next, ask where decryption happens. An Application Load Balancer with an HTTPS listener always decrypts, even if it encrypts again on the way to the instances. If only the instances may decrypt, use a Network Load Balancer with a **TCP** listener on port 443. Its **TLS** listener decrypts too.

## When the rule doesn't hold

**New settings rarely reach old data.** This is the most common surprise:

| You turn on | What already exists | What to do about it |
|---|---|---|
| EBS encryption by default (set per Region) | Old volumes stay unencrypted | Snapshot, then create an encrypted volume |
| S3 replication | Old objects aren't copied | Run S3 Batch Replication once |
| RDS encryption | Can't be turned on for a running instance | Blue/green deployment with a KMS key, then switch over |

An RDS blue/green deployment keeps a synchronized copy (green) beside the live database (blue), so downtime is short. Restoring from a snapshot also gives you an encrypted database, but without the writes made after the snapshot.

**Expiring isn't always deleting.** In a versioned bucket, expiring the current version leaves older versions behind. Add a rule that expires noncurrent versions too.

**Not every lock binds administrators.** Object Lock and Vault Lock both have a *governance* mode, which people with the right permission can bypass. In *compliance* mode, not even the root user can, once any grace period has ended. An Object Lock *legal hold* has no end date, and anyone with permission can remove it.

**A replica is not a backup.** Replication can copy a mistake as faithfully as good data. To go back to a moment before the damage, use versioning or point-in-time recovery.

## How to recognize it

| Wording in the question | Think of |
|---|---|
| "Discover" or "classify" sensitive data | Macie |
| "Including the root user" | Compliance mode |
| "Current and future buckets" | Block Public Access on the account |
| "Must control the key policy" or "rotate every N days" | Customer managed key |
| "Single-tenant HSM", but AWS services must use the keys | CloudHSM key store |
| "The load balancer must not decrypt" | Network Load Balancer, TCP listener |
| "Existing" objects, volumes or databases | An extra step for old data |
| "Another account", with encryption mentioned | Permission on the key from both sides |

If two options remain, ask who could still undo each one. The question often names that person.

## Official documentation

- [AWS KMS concepts](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html)
- [Using a KMS key from another account](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html)
- [Rotating KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)
- [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)
- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [Encrypting Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html)
- [ACM managed renewal](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html)
- [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html)
