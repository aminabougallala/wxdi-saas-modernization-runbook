---
sidebar_position: 1
title: Set up your IBM Cloud account
description: Apply your subscription code and create a resource group for watsonx.data integration.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up your IBM Cloud account

By the end of this page, your IBM Cloud account has the subscription credits applied and a resource group ready for the services you provision next.

- **Who does this:** The person who owns or administers the IBM Cloud account
- **You need:** A subscription code from your IBM seller or business partner, and a work email address (IBMid)
- **Next:** [Provision watsonx.data integration](./02-provision-watsonx-data-integration.md)

:::caution[Open question]
What role or permissions does someone need in an **existing** account to apply a code and create a resource group? Customers with locked-down accounts get stuck here.
:::

:::note
Screenshots use a sample account, **1234567 - Cedar Goods**, and a sample resource group, **CedarGoods**. Your own account name, IDs, and resource names will differ. Pink outlines mark where to click.
:::

## Step 1: Apply the subscription code

Your subscription code adds the credits used to provision watsonx.data integration. Follow the path that matches your situation.

:::warning
A code can be applied to only one account and cannot be removed afterward. Make sure you are in the right account before you apply it.
:::

<Tabs groupId="account-type">
<TabItem value="new" label="New account" default>

1. Go to [cloud.ibm.com](https://cloud.ibm.com), select **Create an account**, and sign up with your work email.

   ![The IBM Cloud login page with Create an account highlighted](./img/shot-000.jpg)

2. Complete the account, email verification, and personal information sections, accept the terms, then select **Create account**.

   ![The Create an IBM Cloud account form with Create account highlighted](./img/shot-002.jpg)

3. When you are asked for payment details (**Verify identity by Card**), select **Register with a code** instead of entering a card.

   ![The Verify identity by Card step with Register with a code highlighted](./img/shot-001.jpg)

4. Paste the subscription code into **Enter code**, then select **Create account**.

   ![The Enter code field](./img/shot-003.jpg)

5. Log in. Your subscription credits are now applied.

</TabItem>
<TabItem value="existing" label="Existing account">

1. Log in to [cloud.ibm.com](https://cloud.ibm.com).

2. On the home page, open **Manage** in the top bar and select **Account**.

   ![The Manage menu with Account highlighted](./img/shot-004.jpg)

3. On the Account page, select **Account settings**. It is available as a tile and in the left navigation.

   ![The Account page with Account settings highlighted](./img/shot-005.jpg)

4. Under **Subscription and feature codes**, select **Apply code**.

   ![The Subscription and feature codes section with Apply code highlighted](./img/shot-007.jpg)

5. Paste the subscription code and select **Apply**.

   ![The Apply code dialog](./img/shot-006.jpg)

</TabItem>
</Tabs>

:::caution[Open question]
How does the reader confirm the credits actually landed (where to look, and how long it takes)? Neither path has a check today.
:::

## Step 2: Create a resource group

A resource group keeps the services for this project together and makes access easier to manage. You will select it when you provision services on the next page.

1. Log in to [cloud.ibm.com](https://cloud.ibm.com).

2. On the home page, open **Manage** and select **Account** (the same menu used in Step 1).

3. On the Account page, select **Resource groups**.

   ![The Account page with Resource groups highlighted](./img/shot-008.jpg)

4. Select **Create**.

   ![The Resource groups page with Create highlighted](./img/shot-010.jpg)

5. Name the group after your company, or company plus team, then select **Create**.

   ![The Create resource group dialog](./img/shot-009.jpg)

## Check your work

The new resource group appears in the **Resource groups** list.

![The Resource groups list showing the new group](./img/shot-012.jpg)

**Next:** [Provision watsonx.data integration](./02-provision-watsonx-data-integration.md)
