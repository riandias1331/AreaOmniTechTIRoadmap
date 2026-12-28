me explique tudo sobre vm gcp:



Machine configuration
Name 
agenda-mernsatck
Region 
us-central1 (Iowa)
Region is permanent
Zone 
Any
Google will choose a zone on your behalf, maximizing VM obtainability. Zone is permanent.

Generate machine type suggestions with Gemini new
Prompt
Try something like: "I want a low-cost machine for web serving"
Describe your workload and requirements (like cost or performance). Generating machine type suggestions is free.









Machine types for common workloads, optimized for cost and flexibility

Series 
Description
vCPUs 
Memory 
CPU Platform

C4	Consistently high performance	2 - 288	4 - 2,232 GB	Intel Emerald Rapids	

C4A	Arm-based consistently high performance	1 - 96	2 - 768 GB	Google Axion	

C4D	Consistently high performance	2 - 384	3 - 3,072 GB	AMD Turin	

N4	Flexible & cost-optimized	2 - 80	4 - 640 GB	Intel Emerald Rapids	

N4A	Arm-based flexibility & cost optimization	1 - 64	2 - 512 GB	Google Axion	

N4D	Flexible & cost-optimized	2 - 96	4 - 768 GB	AMD Turin	

C3	Consistently high performance	4 - 192	8 - 1,536 GB	Intel Sapphire Rapids	

C3D	Consistently high performance	4 - 360	8 - 2,880 GB	AMD Genoa	

E2	Low cost, day-to-day computing	0.25 - 32	1 - 128 GB	Intel Broadwell	

N2	Balanced price & performance	2 - 128	2 - 864 GB	Intel Cascade Lake	

N2D	Balanced price & performance	2 - 224	2 - 896 GB	AMD Milan	

T2A	Scale-out workloads	1 - 48	4 - 192 GB	Ampere Altra	

T2D	Scale-out workloads	1 - 60	4 - 240 GB	AMD Milan	

N1	Balanced price & performance	0.25 - 96	0.6 - 624 GB	Intel Haswell	
Machine type
Choose a machine type with preset amounts of vCPUs and memory that suit most workloads. Or, you can create a custom machine for your workload's particular needs. Learn more 



e2-medium (2 vCPU, 1 core, 4 GB memory)
vCPU

1-2 vCPU (1 shared core)

Memory

4 GB

Provisioning model
VM provisioning model
Standard
Determines how long your VMs will run. Choice is permanent

Set a time limit for the VM

Gracefully shut down the VM
preview
On VM termination
Choose what happens to your VM when it's preempted or reaches its time limit
On host maintenance
Migrate VM instance (Recommended)
When Compute Engine performs periodic infrastructure maintenance it can migrate your VM instances to other hardware without downtime
Host error timeout
Unspecified (default)
When the VM becomes unresponsive, it will terminate after this amount of time
Automatic restart
On (recommended)
Compute Engine can automatically restart VM instances if they are terminated for non-user-initiated reasons (maintenance event, hardware failure, software failure and so on)




Operating system and storage
Name
agenda-mernsatck
Type
New balanced persistent disk
Size
10 GB
Snapshot schedule 
default-schedule-1
License type 
Free
Image
 Ubuntu 24.04 LTS
Additional disks
Container
Deprecated
Deploy a container image to this VM instance



Data protection
Protect your data against failures and errors. Learn more 
Backups
You can automate recurring backups through a backup plan or snapshot schedule. Learn more 

Backup plan
Back up the full VM. These immutable backups are secured by backup vault against accidental or malicious deletion. Managed by Backup and DR Service, a separate service from Compute Engine with independent certifications and accreditation. Learn more 

Snapshot schedules
Back up disks only. This provides foundational protection at a lower cost. Learn more 
Select or create a snapshot schedule 
default-schedule-1
Every day, starts between 8:00 PM and 9:00 PM, Storage location: us (United States) More details

No backups
Neither VM nor disks will be backed up. If data is deleted or corrupted for any reason, you won't be able to recover it.
Replication

Use synchronous replication
Switch to a regional disk, which is a single disk with storage replicas in two zones. Enables zero RPO (no data loss) and VM attachment in two zones. Learn more 

Use asynchronous replication
Replicate data from one disk to a secondary disk in another region for cross-region disaster recovery. Learn more 

Exclude boot disk from data replication
Save costs by only replicating data in non-boot disks.



Networking
Firewall 
Select firewall rules to allow specific network traffic from the Internet. Firewall rules will only be applied when an instance is created.


Allow HTTP traffic

Allow HTTPS traffic

Allow Load Balancer Health Checks
Network tags
Network tags
Hostname
Hostname
agenda-mernsatck.us-central1.c.project-fd1b1ff6-af3b-4164-9a8.internal
Set a custom hostname for this instance or leave it default. Choice is permanent
IP forwarding 

Enable
Network performance configuration
Network bandwidth 

Enable per VM Tier_1 networking performance
Maximum outbound network bandwidth: 2Gbps
VM to Public IP: 2Gbps

Network interfaces
Network interface is permanent
nic0 default default IPv4 (10.128.0.0/20)

Dynamic Network Interfaces



Observability
Ops Agent (Recommended) 

Observe your instance and application through collection of logs and metrics.


Install Ops Agent for Monitoring and Logging
The Ops Agent can be installed but may be lacking permissions to send telemetry. Please choose a different Service Account or add the necessary IAM roles. Learn more 
Display device

Enable to use screen capturing and recording tools.


Enable display device




Security
Identity and API access
Service accounts
Service account
Compute Engine default service account
To access instances with this service account you need to add the Service Account User role: roles/iam.serviceAccountUser. Learn more 
Access scopes

Allow default access

Allow full access to all Cloud APIs

Set access for each API
Confidential VM service
Confidential Computing is disabled on this VM instance
Shielded VM 
Turn on all settings for the most secure configuration.



Turn on Secure Boot

Turn on vTPM

Turn on Integrity Monitoring
VM access
Manage how users connect to the VM

By default, when you connect to a VM using this console or gcloud, your SSH keys are generated automatically. Learn more 
Monthly estimate

$25.46
That's about $0.03 hourly

Pay for what you use: no upfront costs and per second billing

Item
Monthly estimate
2 vCPU + 4 GB memory
$24.46
10 GB balanced persistent disk
$1.00
Logging
Cost varies 
Monitoring
Cost varies 
Snapshot schedule
Cost varies 
Total
$25.46
Compute Engine pricing 
Cloud Operations pricing 




Advanced
Description
Deletion protection 

Enable deletion protection
Reservations

Use automatic selection
Google Cloud will select an existing reservation that matches properties of your instance

Choose a reservation

Don't use a reservation
Automation
Startup script
You can choose to specify a startup script that will run when your instance boots up or restarts. Startup scripts can be used to install software and updates, and to ensure that services are running within the virtual machine. Learn more 

Metadata
You can set custom metadata for an instance or project outside of the server-defined metadata. This is useful for passing in arbitrary values to your project or instance that can be queried by your code on the instance. Learn more 
Data encryption

Google-managed encryption key
Keys owned by Google

Cloud KMS key
Keys owned by customers
You can now automate creation of Cloud KMS keys using Autokey.
Customer Managed Encryption Key (CMEK) revocation policy
You can configure this VM to shut down when the key associated with any attached disk is revoked. Learn more 


Shut down (recommended)

Do nothing
Sole-tenancy
Selected machine type is not compatible with Sole-tenancy.
Monthly estimate

$25.46
That's about $0.03 hourly

Pay for what you use: no upfront costs and per second billing

Item
Monthly estimate
2 vCPU + 4 GB memory
$24.46
10 GB balanced persistent disk
$1.00
Logging
Cost varies 
Monitoring
Cost varies 
Snapshot schedule
Cost varies 
Total
$25.46
Compute Engine pricing 
Cloud Operations pricing 







Quais são as configurações obrigatórias, básicas e avançadas?