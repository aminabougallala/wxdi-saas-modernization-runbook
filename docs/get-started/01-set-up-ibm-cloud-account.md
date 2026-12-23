---
sidebar_position: 1
title: Set up your IBM Cloud account
description: Apply a subscription code to an IBM Cloud account and create a resource group.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up your IBM Cloud account

This page describes how to apply a subscription code to an IBM Cloud account and create a resource group for watsonx.data integration.

## Overview

A subscription code adds the credits that you use to provision watsonx.data integration. A resource group organizes the services that you provision and controls access to them.

## Requirements

- A subscription code from your IBM seller or IBM Business Partner.
- A work email address to use as your IBMid.

:::note
The screenshots in this runbook use a sample account, `1234567 - Cedar Goods`, and a sample resource group, `CedarGoods`. Pink outlines mark the control to use.
:::

## Apply the subscription code

:::warning
You can apply a subscription code to one account only. You cannot remove the code after you apply it.
:::

<Tabs groupId="account-type">
<TabItem value="new" label="New account" default>

Complete the following steps to create an account and apply the code:

1. Go to [cloud.ibm.com](https://cloud.ibm.com) and click **Create an account**.

   ![The IBM Cloud login page with Create an account outlined](./img/shot-000.jpg)

2. Complete the account, email verification, and personal information sections. Accept the terms, then click **Create account**.

   ![The Create an IBM Cloud account form with Create account outlined](./img/shot-002.jpg)

3. On the **Verify identity by Card** page, click **Register with a code**.

   ![The Verify identity by Card page with Register with a code outlined](./img/shot-001.jpg)

4. Enter the subscription code in **Enter code**, then click **Create account**.

   ![The Enter code field](./img/shot-003.jpg)

5. Log in to IBM Cloud.

</TabItem>
<TabItem value="existing" label="Existing account">

Complete the following steps to apply the code to an existing account:

1. Log in to [cloud.ibm.com](https://cloud.ibm.com).

2. Click **Manage** > **Account**.

   ![The Manage menu with Account outlined](./img/shot-004.jpg)

3. Click **Account settings**.

   ![The Account page with Account settings outlined](./img/shot-005.jpg)

4. In **Subscription and feature codes**, click **Apply code**.

   ![The Subscription and feature codes section with Apply code outlined](./img/shot-007.jpg)

5. Enter the subscription code, then click **Apply**.

   ![The Apply a code dialog](./img/shot-006.jpg)

</TabItem>
</Tabs>

## Create a resource group

Complete the following steps to create a resource group:

1. Click **Manage** > **Account**.

2. Click **Resource groups**.

   ![The Account page with Resource groups outlined](./img/shot-008.jpg)

3. Click **Create**.

   ![The Resource groups page with Create outlined](./img/shot-010.jpg)

4. Enter a name for the resource group, then click **Create**. Use your company name, or your company and team name.

   ![The Create a new resource group dialog](./img/shot-009.jpg)

5. Verify that the resource group appears in the list.

   ![The Resource groups list with the new group](./img/shot-012.jpg)

## Next steps

[Provision watsonx.data integration](./02-provision-watsonx-data-integration.md) in the resource group.
