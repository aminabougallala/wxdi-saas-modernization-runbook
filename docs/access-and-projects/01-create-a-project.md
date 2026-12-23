---
sidebar_position: 1
title: Create a project
description: Create your first watsonx.data integration project.
---

import InteractiveDemo from '@site/src/components/InteractiveDemo';

# Create a project

By the end of this page, you have a project: the workspace that holds your flows, connections, and other assets.

- **Who does this:** Anyone who can log in to the control plane
- **You need:** A [provisioned service](../get-started/02-provision-watsonx-data-integration.md), including Cloud Object Storage

:::caution[Open question]
Can any user create a project, or does it take a specific role? And how should a team decide how many projects to create: one per legacy project, one per environment, or something else?
:::

Click through the walkthrough, or follow the written steps below it.

<InteractiveDemo src="https://demo-now.techzone.ibm.com/psl/p3j0xe0" title="Create a project" />

## Steps

1. On the home page, find the **Projects** tile and select **Add project** (+).

2. Enter a **Name** for the project. The example uses `STAGING`.

3. Add a **Description** (optional). Say what the project is for; the example notes the legacy project it comes from.

4. Add **Tags** (optional) to make projects easier to find. Separate tags with commas and press Enter. The example adds `DEV`.

5. Check that **Storage** shows your Cloud Object Storage instance, then select **Create**.

   :::warning
   If **Storage** is empty, Cloud Object Storage has not been provisioned for this account. Go back to [Provision watsonx.data integration](../get-started/02-provision-watsonx-data-integration.md) and complete Step 1.
   :::

:::caution[Open question]
Is the warning above right about what the reader sees when Object Storage is missing? I wrote it from the form layout, not from a failed attempt.
:::

## Check your work

:::caution[Open question]
What does the reader see after selecting Create, and how do they confirm the project exists? The recording stops at the Create button.
:::

:::caution[Open question]
What is the next page? The likely one is giving the rest of the team access to the project.
:::
