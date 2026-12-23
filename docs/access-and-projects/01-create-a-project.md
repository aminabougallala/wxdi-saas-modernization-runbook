---
sidebar_position: 1
title: Create a project
description: Create a project in watsonx.data integration.
---

import InteractiveDemo from '@site/src/components/InteractiveDemo';

# Create a project

This page describes how to create a project in watsonx.data integration.

## Overview

A project is a workspace for your flows, connections, and other assets. Each project stores its assets in IBM Cloud Object Storage.

Create one project for each existing DataStage project. Use these projects as your development environment. When you migrate, import the production version of each legacy project.

## Requirements

- A watsonx.data integration service and a Cloud Object Storage instance. Refer to [Provision watsonx.data integration](../get-started/02-provision-watsonx-data-integration.md).

## Create a project

This page provides the procedure in two forms:

- **Interactive walkthrough**: a simulation of the product that you click through on this page. Use it to learn the procedure. It does not change your account.
- **Procedure**: the written steps to complete in your own account.

### Interactive walkthrough

<InteractiveDemo src="https://demo-now.techzone.ibm.com/psl/p3j0xe0" title="Create a project" />

### Procedure

Complete the following steps in watsonx.data integration to create a project:

1. On the home page, click **Add project** (+) in the **Projects** tile.

   ![The home page with the Add project button outlined](./img/add-project.png)

2. Enter a **Name**.

   ![The Create a project form with the Name field outlined](./img/name.png)

3. Optional: Enter a **Description**.

   ![The Description field outlined](./img/description.png)

4. Optional: Enter one or more **Tags**. Separate tags with commas, then press Enter.

   ![The Tags field outlined, with a DEV tag added](./img/tags.png)

5. Verify that **Storage** shows your Cloud Object Storage instance, then click **Create**.

   ![The Storage field and the Create button outlined](./img/create.png)

   :::note
   If your account does not have a Cloud Object Storage instance, the form prompts you to create one.
   :::

6. Verify that the project opens on the **Overview** tab and that the project name appears at the top of the page.

   ![The project Overview tab with the project name outlined](./img/project-overview.png)
