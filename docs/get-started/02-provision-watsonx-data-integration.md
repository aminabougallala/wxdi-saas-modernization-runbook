---
sidebar_position: 2
title: Provision watsonx.data integration
description: Provision Cloud Object Storage and watsonx.data integration, then log in to the control plane.
---

# Provision watsonx.data integration

By the end of this page, watsonx.data integration is running on the fully managed SaaS control plane in your chosen region, and you have logged in for the first time.

- **Who does this:** The person who owns or administers the IBM Cloud account
- **You need:** A completed [account setup](./01-set-up-ibm-cloud-account.md) (credits applied, resource group created) and your chosen region: Toronto, Dallas, or Frankfurt

:::caution[Open question]
Roughly how long does this page take end to end, including the wait for each service to show Active?
:::

## Step 1: Provision IBM Cloud Object Storage

Cloud Object Storage (COS) is provisioned once per account.

:::caution[Open question]
What should the reader do if the account already has a COS instance: reuse it and skip this step? And one line on what watsonx.data integration uses COS for would help here.
:::

1. In **Search resources and products** at the top of the page, search for `object storage` and select the **Object Storage** service from the catalog results.

   ![The catalog search results with Object Storage highlighted](./img/shot-011.jpg)

2. Select the **Standard** plan.

3. Rename the service if you prefer, and under **Select a resource group** choose the group you created during account setup.

   ![The Object Storage configuration with the resource group selector highlighted](./img/shot-014.jpg)

4. Agree to the terms and select **Create**.

5. Open the **Resource list** and confirm the service shows **Active** under **Storage**.

   ![The Resource list showing Object Storage as Active](./img/shot-013.jpg)

## Step 2: Provision watsonx.data integration

This creates your watsonx.data integration service on the fully managed control plane in the region you choose.

1. In **Search resources and products**, search for `watsonx.data integration` and select it from the catalog results.

   ![The catalog search results with watsonx.data integration highlighted](./img/shot-015.jpg)

2. Under **Select a location**, choose the region for your control plane: Toronto, Dallas, or Frankfurt.

   ![The location selector](./img/shot-016.jpg)

   :::tip
   Note the region you choose. You need it when you log in.
   :::

3. Select the **Essentials** plan.

   ![The plan list with Essentials highlighted](./img/shot-017.jpg)

4. Rename the service if you prefer, and select the resource group you created during account setup.

   ![The service name and resource group fields](./img/shot-018.jpg)

5. Agree to the license terms and select **Create**.

   ![The license terms checkbox and Create button](./img/shot-019.jpg)

6. Open the **Resource list** and confirm the service shows **Active** under **Analytics**.

   ![The Resource list showing watsonx.data integration as Active](./img/shot-020.jpg)

:::caution[Open question]
Is Essentials always the right plan, or does it depend on what the customer bought? If it varies, say how the reader knows which to pick.
:::

## Step 3: Log in to the control plane

Use the login page for the region you selected in Step 2.

1. For your first login, clear your browser cookies or use a private (incognito) window.

2. Open the login page for your region:

   | Region | Login page |
   |---|---|
   | Toronto | https://ca-tor.dai.cloud.ibm.com/df/home?context=df |
   | Dallas | https://dataplatform.cloud.ibm.com/df/home?context=df |
   | Frankfurt | https://eu.dataplatform.cloud.ibm.com/df/home?context=df |

3. On the login page, check that **Work with resources in this IBM Cloud region** shows the region you provisioned in. Change it from the list if needed.

   ![The login page with the region selector highlighted](./img/shot-021.jpg)

4. Enter your IBMid and select **Log in**.

   ![The IBMid field and Log in button](./img/shot-022.jpg)

:::caution[Open question]
What does the reader see if they skip the private window, pick the wrong region, or land in the wrong context? Those symptoms belong in a troubleshooting article linked from here.
:::

## Check your work

1. On the home page, the region selector in the top bar shows the correct region.

   ![The home page with the region selector highlighted](./img/shot-023.jpg)

2. In the app switcher (the grid icon at the top right), **Data Fabric** is the selected context.

   ![The app switcher with Data Fabric selected](./img/shot-024.jpg)

You are ready to start working in watsonx.data integration.

:::caution[Open question]
What is the next page? At this point one person can log in. The likely next stage is giving the rest of the team access and creating the first project.
:::
