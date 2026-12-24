---
title: Services at a glance
---

# Services at a glance

Some questions are hard only because you have never met the service in one of the options. This page covers services that the other pages barely mention.

**The rule: name the job first, then find the service built for it.** Two services often sound alike but do different jobs.

## How to use this page

Cover the first column and guess the service from the wording. Where you miss, read the last column, because it holds the likely wrong option.

Example: a company has 4,000 scanned claim forms and wants each field in a database. The job is reading documents, so the answer is Amazon Textract. Amazon Comprehend is tempting, but its job is finding meaning in text, not reading form fields.

## Security and access

| Service | What it is for | Wording that points to it | Confused with |
|---|---|---|---|
| Amazon Detective | Tracing how a security finding began and what it touched | "Root cause", "scope of the incident" | GuardDuty, which raises the finding |
| AWS Security Hub CSPM | Scoring accounts against security standards and gathering findings in one place | "Score against CIS or PCI DSS", "all accounts in one view" | GuardDuty, which only detects threats |
| AWS CloudTrail | Recording who called which AWS API | "Who deleted it?", "prove the log is intact" | AWS Config, which records settings, not callers |
| AWS Config | Recording how resources are set up, checking them against rules, and starting repairs | "Existing and future resources", "configuration history" | Service control policies, which block requests but repair nothing |
| AWS Client VPN | Connecting people's devices to a private network | "Remote staff", "laptops" | Site-to-Site VPN, which connects a whole network |
| AWS Resource Access Manager | Sharing one resource, such as a subnet, with other accounts | "Create once, share with other accounts" | Service Catalog, which creates new resources |
| AWS Service Catalog | Letting teams launch approved products themselves | "Only approved stacks", "no direct permissions" | CloudFormation alone, which uses the person's own permissions unless you give it a role |

The exam guide says "AWS Security Hub". AWS now uses that name for a separate, broader product. The standards checks are in Security Hub CSPM (cloud security posture management).

Explained elsewhere: [directories and Cognito](./domain1/iam-access.md), [Inspector and firewalls](./domain1/workload-security.md), [Macie, Artifact and CloudHSM](./domain1/data-protection.md).

## Moving and running applications

| Service | What it is for | Wording that points to it | Confused with |
|---|---|---|---|
| AWS Transform MGN (formerly Application Migration Service) | Moving servers to EC2 unchanged | "Lift and shift", "the data center closes" | Elastic Disaster Recovery, which keeps a copy ready for a disaster |
| AWS Elastic Beanstalk | Running a web application from its code. In Standard mode, it runs on EC2 servers you can still reach | "Upload the code", "no container experience" | ECS on Fargate, which needs containers and hides the servers |
| AWS Amplify | Building and hosting web apps from a Git repository | "Front-end team", "preview each change" | An S3 website, which serves only static files |
| AWS Device Farm | Testing apps on real phones and tablets | "Many device models" | Amplify, which hosts the app |
| Amazon ECS Anywhere | Running ECS containers on your own servers | "Already uses ECS", "existing hardware" | Outposts, which is AWS hardware |
| Amazon EKS Anywhere | Running whole Kubernetes clusters on your own hardware | "Kubernetes" and "disconnected" | EKS Hybrid Nodes, which needs a reliable link to AWS |
| AWS Wavelength | Running servers inside a mobile carrier's network | "5G", "very low latency" | Local Zones, which are near a city but outside the carrier's network |
| Volume Gateway | Giving on-premises servers block storage backed by AWS | "iSCSI", a protocol for network disks | S3 File Gateway, which shares files |
| Tape Gateway | Replacing physical backup tapes with virtual ones | "Keep the backup software" | AWS Backup, which is not a tape library |

Volume Gateway has two modes. *Cached* keeps the data in AWS and recent data on site. *Stored* keeps all of it on site and backs it up to AWS.

Explained elsewhere: [Outposts](./domain4/compute-network-cost.md), [File Gateway](./domain3/storage-compute.md), [Elastic Disaster Recovery](./domain2/disaster-recovery.md).

## Data and streaming

| Service | What it is for | Wording that points to it | Confused with |
|---|---|---|---|
| Amazon MSK | Running Apache Kafka without managing it yourself | "Existing Kafka clients", "no code changes" | Kinesis Data Streams, which has its own API |
| Amazon Kinesis Video Streams | Storing and replaying live video | "Cameras", "replay from a chosen time" | Kinesis Data Streams, which carries small records |
| Amazon OpenSearch Service | Searching long text and exploring logs | "Search box", "best matches first" | Athena, which runs SQL on files in S3 |
| Amazon AppFlow | Copying records from online business applications, without code | "Salesforce", "on a schedule" | DataSync, which copies files |

Neptune, DocumentDB and Keyspaces are on the [databases page](./domain3/databases.md). The clues are relationships, MongoDB and Cassandra. For Kinesis, Glue and EMR, see [data ingestion](./domain3/network-ingestion.md).

## Language, vision and machine learning

| Service | What it is for | Wording that points to it | Confused with |
|---|---|---|---|
| Amazon Transcribe | Speech to text | "Call recordings", "subtitles" | Polly, the opposite direction |
| Amazon Polly | Text to speech | "Read aloud" | Transcribe |
| Amazon Translate | Text into another language | "Customers write in many languages" | Comprehend, which detects a language but doesn't translate |
| Amazon Comprehend | Finding sentiment and names in text, or sorting it into your own categories | "Sort reviews or tickets" | Textract, which reads documents but doesn't find sentiment |
| Amazon Lex | Building voice and text chatbots | "Conversation", "ask for a missing date" | Transcribe, which doesn't reply |
| Amazon Textract | Reading text, form fields and tables in documents | "Scanned forms", "invoices" | Rekognition, which is for photos and video |
| Amazon Rekognition | Finding objects, faces and unsafe content in images | "Photos", "no machine learning skills" | SageMaker AI |
| Amazon SageMaker AI | Building, training and hosting your own model | "Our data scientists", "our own model" | The ready-made services above |

Several can work in a chain: Transcribe turns a call into text, Translate changes the language, and Comprehend finds the sentiment.

## Monitoring, cost and licensing

| Service | What it is for | Wording that points to it | Confused with |
|---|---|---|---|
| AWS Health Dashboard | Showing AWS events that affect your resources | "Scheduled maintenance", "retirement" | CloudWatch, which watches your own metrics |
| Amazon Managed Service for Prometheus | Storing and querying Prometheus metrics | "Existing Prometheus rules" | Managed Grafana, which shows metrics but doesn't store them |
| Amazon Managed Grafana | One operations dashboard over many sources | "Existing Grafana dashboards" | AWS Quick Sight, the business-report part of AWS Quick (Amazon Quick in the exam guide) |
| AWS Well-Architected Tool | Guiding a team through a design review | "Consistent review", "track improvements" | Trusted Advisor, which checks deployed resources automatically |
| AWS Cost and Usage Report | Delivering the most detailed billing data | "Query billing with SQL", "split a shared cluster's cost" | Cost Explorer, which has ready-made charts |
| AWS License Manager | Tracking licenses and enforcing limits | "Refuse the launch when licenses run out" | Dedicated Hosts, which provide the hardware |
| Dedicated Hosts | A physical server whose sockets and cores you can see | "Licensed per core or socket" | Dedicated Instances, which don't show cores |

Budgets, Cost Explorer and Savings Plans are on the pages about [storage cost](./domain4/storage-database-cost.md) and [compute cost](./domain4/compute-network-cost.md).

## When the wording misleads

- **One word is not proof.** "Kubernetes on our own servers" fits both EKS Anywhere and Hybrid Nodes. The connection to AWS decides.
- **A special service can be too much.** If each query looks up a known key, DynamoDB is enough, even when the data has relationships.

## Services you may meet in old material

Don't choose these for a new design. The exam guide still lists the ones marked with an asterisk.

- **Shut down:** AWS Proton*, Amazon QLDB, Amazon Elastic Transcoder.
- **Closed to new customers:** Application Discovery Service*, Data Pipeline*, Audit Manager, App Runner, Simple AD, Kendra, Forecast and Fraud Detector.
- **Closing:** AWS Data Exchange* takes no new subscribers after January 15, 2027, and ends on February 28, 2028. AWS Snowball Edge (part of the Snow Family*) is closed to new customers, and support in commercial Regions ends on December 31, 2026.
- **No longer sold by AWS:** VMware Cloud on AWS*. AWS now offers Amazon Elastic VMware Service.

## Official documentation

- [SAA-C03 in-scope services](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html)
- [Services in maintenance](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)
- [Services in full shutdown](https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html)
- [AWS Data Exchange](https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html)
- [AWS Data Pipeline](https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/what-is-datapipeline.html)
- [AWS Snowball Edge](https://docs.aws.amazon.com/snowball/latest/developer-guide/whatisedge.html)
- [AWS Snowball end of support](https://aws.amazon.com/snowball/)
- [Amazon Quick is now AWS Quick](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-quick-aws-quick/)
- [Amazon Elastic VMware Service](https://docs.aws.amazon.com/evs/latest/userguide/what-is-evs.html)
- [Amazon Detective](https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html)
- [Security Hub](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html)
- [AWS Config remediation](https://docs.aws.amazon.com/config/latest/developerguide/remediation.html)
- [Client VPN](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html)
- [Resource Access Manager](https://docs.aws.amazon.com/ram/latest/userguide/what-is.html)
- [Service Catalog launch constraints](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-launch.html)
- [AWS Transform MGN](https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html)
- [Elastic Beanstalk](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)
- [EKS deployment options](https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html)
- [Wavelength](https://docs.aws.amazon.com/wavelength/latest/developerguide/what-is-wavelength.html)
- [Volume Gateway](https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html)
- [Amazon MSK](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html)
- [Kinesis Video Streams](https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html)
- [OpenSearch Serverless](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-overview.html)
- [AppFlow](https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html)
- [Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)
- [Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)
- [Lex](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)
- [AWS Health](https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html)
- [Well-Architected Tool](https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html)
- [Split cost allocation data](https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html)
- [License Manager](https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html)
- [Dedicated Hosts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)
