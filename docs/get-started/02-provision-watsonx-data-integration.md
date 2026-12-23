---
sidebar_position: 2
title: Provision watsonx.data integration
description: Provision IBM Cloud Object Storage and watsonx.data integration, then log in to the control plane.
---

# Provision watsonx.data integration

This page describes how to provision IBM Cloud Object Storage and watsonx.data integration, and how to log in to the control plane.

## Overview

watsonx.data integration runs on a fully managed control plane in the IBM Cloud region that you select. Projects store their assets in IBM Cloud Object Storage, so you provision a Cloud Object Storage instance first.

## Requirements

- An IBM Cloud account with a subscription code applied and a resource group. Refer to [Set up your IBM Cloud account](./01-set-up-ibm-cloud-account.md).
- The region for your control plane: Toronto, Dallas, or Frankfurt.

Each service takes up to a few minutes to provision.

## Provision Cloud Object Storage

You provision Cloud Object Storage one time for each account. If your account already has a Cloud Object Storage instance, skip this section.

1. In the search bar, enter `object storage`, then click **Object Storage** in the catalog results.

   ![The catalog search results with Object Storage outlined](./img/shot-011.jpg)

2. Select the **Standard** plan.

3. In **Select a resource group**, select your resource group. Optionally, change the service name.

   ![The Standard plan and the resource group field outlined](./img/shot-014.jpg)

4. Accept the terms, then click **Create**.

5. Open the **Resource list** and verify that the service is **Active** under **Storage**.

   ![The Resource list with the Object Storage instance active](./img/shot-013.jpg)

## Provision the service

1. In the search bar, enter `watsonx.data integration`, then click the service in the catalog results.

   ![The catalog search results with watsonx.data integration outlined](./img/shot-015.jpg)

2. In **Select a location**, select the region for your control plane.

   ![The location list](./img/shot-016.jpg)

   :::note
   Record the region. You need it to log in.
   :::

3. Select the **Essentials** plan.

   ![The plan list with Essentials outlined](./img/shot-017.jpg)

4. Select your resource group. Optionally, change the service name.

   ![The service name and resource group fields](./img/shot-018.jpg)

5. Accept the license terms, then click **Create**.

   ![The license terms checkbox and the Create button](./img/shot-019.jpg)

6. Open the **Resource list** and verify that the service is **Active** under **Analytics**.

   ![The Resource list with the watsonx.data integration service active](./img/shot-020.jpg)

## Log in to the control plane

1. Open a private browser window. For your first login, a private window prevents conflicts with existing IBM Cloud sessions.

2. Go to the login page for your region.

   | Region | Login page |
   |---|---|
   | Toronto | https://ca-tor.dai.cloud.ibm.com/df/home?context=df |
   | Dallas | https://dataplatform.cloud.ibm.com/df/home?context=df |
   | Frankfurt | https://eu.dataplatform.cloud.ibm.com/df/home?context=df |

3. Verify that **Work with resources in this IBM Cloud region** shows your region.

   ![The login page with the region field outlined](./img/shot-021.jpg)

4. Enter your IBMid, then click **Log in**.

   ![The IBMid field and the Log in button](./img/shot-022.jpg)

5. On the home page, verify that the region selector shows your region.

   ![The home page with the region selector outlined](./img/shot-023.jpg)

6. Click the app switcher and verify that **Data Fabric** is selected.

   ![The app switcher with Data Fabric selected](./img/shot-024.jpg)

## Next steps

[Create a project](../access-and-projects/01-create-a-project.md) to hold your flows and connections.
