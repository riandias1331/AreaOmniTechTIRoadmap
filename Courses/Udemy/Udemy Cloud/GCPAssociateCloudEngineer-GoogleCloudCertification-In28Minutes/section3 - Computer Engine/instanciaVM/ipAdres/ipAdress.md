# Step 05 - Understanding Internal and External IP Addresses V2

## CREATE IN VPC NETWORK


## Internal IP Addresses
- Used for communication within a private network (e.g., within a VPC in Google Cloud).
- Not accessible from the public internet.
- Typically assigned automatically by the cloud provider.

## External IP Addresses
- Used for communication with resources outside the private network (e.g., the internet).
- Allow external clients to access your resources.
- Can be ephemeral (temporary) or static (reserved).

## Key Points
- Internal IPs are ideal for secure, private communication between cloud resources.
- External IPs are required when you need to expose services to the internet.
- Assign external IPs only when necessary to minimize security risks.

## Example (Google Cloud)
- VM Instance with only an internal IP: Accessible only within the VPC.
- VM Instance with an external IP: Accessible from the internet (if firewall rules allow).


## Playing with Static IP Addresses in Google Cloud

- Static external IP addresses are reserved so they remain the same even if the resource (e.g., VM) is stopped or restarted.
- Useful for applications that require a consistent IP address (e.g., DNS records, whitelisting).
- Can be reserved and released via the Google Cloud Console or `gcloud` CLI.

### Reserving a Static External IP (Console)
1. Go to **VPC network** > **External IP addresses** in the Cloud Console.
2. Click **RESERVE STATIC ADDRESS**.
3. Provide a name and select the region.
4. Click **Reserve**.

### Reserving a Static External IP (gcloud CLI)
```sh
gcloud compute addresses create my-static-ip --region=us-central1
```

### Assigning the Static IP to a VM
- When creating or editing a VM, select the reserved static IP from the external IP dropdown.

> **Note:** Remember to release unused static IPs to avoid unnecessary charges.




#####



## Creating IP Addresses in VPC Networks (Google Cloud)

### Internal IP Addresses
- Internal IPs are automatically assigned to VM instances when you create them in a VPC network.
- You can specify a custom internal IP address when creating a VM:
    ```sh
    gcloud compute instances create my-vm \
        --network=default \
        --subnet=default \
        --private-network-ip=10.128.0.50
    ```

### External IP Addresses
- By default, a VM can be assigned an ephemeral external IP.
- To assign a reserved static external IP:
    1. Reserve a static IP (see above).
    2. Assign it during VM creation:
         ```sh
         gcloud compute instances create my-vm \
             --network=default \
             --subnet=default \
             --address=my-static-ip
         ```

### Console Steps
1. Go to **VPC network** > **VM instances**.
2. Click **Create Instance**.
3. Under **Network interfaces**, configure internal/external IPs as needed.
4. Save and create the VM.

> **Tip:** Internal IPs are managed within subnets; external IPs can be assigned or removed as needed for internet access.