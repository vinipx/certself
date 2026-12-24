import type { CheatsheetItem } from '@site/src/lib/types';

const items: CheatsheetItem[] = [
  // 1b
  { id: 4, domain: 1, tag: 'AI', title: 'Match the SageMaker AI option to the request', body: 'Steady traffic, fast answers: real-time endpoint.\nSmall, short requests with idle gaps: Serverless Inference (no GPU).\nLarge or slow requests that arrive one by one: Asynchronous Inference.\nA whole dataset ready up front: batch transform.' },
  { id: 5, domain: 1, tag: 'AI', title: 'Let the data rule choose the Bedrock inference profile', body: 'Must stay in an area such as the EU: geographic profile.\nNo location limit: global profile, which costs less.\nMust stay in one named Region: no cross-Region profile.\n\nA Region-deny SCP can block either profile, so check it first.' },
  { id: 6, domain: 1, tag: 'AI', title: 'Share a model with other accounts', body: 'Third-party model at a negotiated price: managed entitlements. Accept the offer in the management account, or in an administrator registered before accepting.\nYour own custom model: AWS RAM within the organization, then the recipient copies it.\n\nConsolidated billing alone does not pass on the negotiated price.' },
  // 2b
  { id: 16, domain: 2, tag: 'Encryption', title: 'Pick the simplest key store the rule allows', body: 'No special rule: standard KMS key.\nMust show control of the key material: imported material.\nSingle-tenant HSM, used by EBS or RDS: CloudHSM key store.\nKeys must stay outside AWS: external key store.\nApplication needs PKCS #11: CloudHSM directly.' },
  { id: 17, domain: 2, tag: 'Encryption', title: 'Certificates: who holds the key, who renews?', body: 'ACM on a load balancer or CloudFront: ACM does both.\nExportable public certificate: ACM holds the key and renews, you redeploy.\nACME: your client holds the key and renews.\nImported: you supply the key and renew.\nPrivate CA through ACM: ACM renews. Through IssueCertificate: it does not.' },
  {
    id: 18, domain: 2, tag: 'Encryption', title: 'Set the TLS policy in the template',
    body: 'Name a policy with PQ in it to offer post-quantum key exchange. This one also accepts TLS 1.2 clients, which get classical key exchange.\n\nIf CloudFormation leaves the policy out, the listener gets the older ELBSecurityPolicy-2016-08.',
    code: `Listener:
  Type: AWS::ElasticLoadBalancingV2::Listener
  Properties:
    Protocol: HTTPS
    SslPolicy: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`,
  },
];

export default items;
