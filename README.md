# CI/CD Pipeline: Jenkins → Docker → Kubernetes (EKS / Minikube)

![banner](/mnt/data/A_professional_digital_graphic_design_banner_featu.png)

## Overview
This repository demonstrates a production-style CI/CD pipeline that builds a sample Node.js microservice,
creates a Docker image, pushes it to Docker Hub, and deploys to Kubernetes using `kubectl` manifests.

**Key components**
- Jenkinsfile (declarative pipeline)
- Dockerfile (app container)
- k8s/ (Kubernetes manifests)
- infra/ (optional scripts to create cluster or resources)

---
## Quickstart (local Minikube)

1. Start Minikube:
   ```bash
   minikube start --driver=docker
   ```
2. Build Docker image locally (Minikube Docker daemon):
   ```bash
   eval $(minikube docker-env)
   docker build -t yeswanth-demo-app:latest .
   ```
3. Apply k8s manifests:
   ```bash
   kubectl apply -f k8s/
   ```
4. Expose service (Minikube):
   ```bash
   minikube service demo-app-service --url
   ```

---
## Jenkins Integration (high level)
1. Jenkinsfile defines stages: checkout, build, test, build-image, push-image, deploy.
2. Jenkins needs credentials:
   - DOCKERHUB_CREDENTIALS (username/password)
   - KUBECONFIG (or configure kubectl on agent)
3. On successful push, Jenkins runs `kubectl apply` to deploy updated manifests.

---
## Files
- `Jenkinsfile` - Declarative pipeline for CI/CD.
- `Dockerfile` - Node.js sample app containerization.
- `app/` - Sample Node.js microservice source.
- `k8s/` - Kubernetes manifests (Deployment, Service, Ingress optional).
- `infra/` - Helper scripts (examples) for cluster setup.

## Notes
- Replace Docker repository names and credentials with your own.
- For EKS deployment, create an EKS cluster and ensure Jenkins agent can access kubeconfig.
