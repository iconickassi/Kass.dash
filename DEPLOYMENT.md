# Deployment Guide

## Important: rotate previously published credentials

This repository previously contained plaintext deployment credentials. Treat every previously committed credential as compromised and revoke or rotate it in the provider that issued it before deploying. Do not reuse secrets copied from repository history.

## Deploying to Vercel

1. Import the repository into the correct Vercel team and select the repository root.
2. Configure environment variables in the Vercel project settings, then deploy.
3. Add the intended domain in project settings and verify DNS and TLS in Vercel.

## Required authentication configuration

Set `JWT_SECRET` and `REFRESH_SECRET` to independently generated random values of at least 32 characters. Set `ADMIN_PASSWORD` to a unique password with at least 16 characters. These values must be stored in Vercel environment settings, not in source files, documentation, or the browser. The app intentionally does not provide a built-in demo account.

The current workspace and agent data stores are process-local or filesystem-backed and are not durable across serverless invocations or deployments. Do not treat this deployment as production-ready for persistent user/workspace data until these stores are migrated to a managed database and storage layer.

## Deployment verification

After deployment, verify authentication, protected API access, all configured integrations, and persistence across a new deployment. Confirm the Vercel deployment is healthy and the intended domain is assigned before describing the app as live.
