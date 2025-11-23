Jenkins credentials and configuration:
- Create a Jenkins credential of type Username with password for Docker Hub (id: dockerhub-creds)
- Ensure Jenkins agents have docker and kubectl installed or use containerized agents
- Optionally store kubeconfig in Jenkins credentials and write it to ~/.kube/config during the pipeline
