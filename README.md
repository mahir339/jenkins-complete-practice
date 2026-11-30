# Student Task Manager

A simple frontend application built using HTML, CSS and JavaScript.

## Features
- Add tasks
- Mark tasks as completed
- Delete tasks
- View total, pending and completed task counts

## Run locally
Open index.html in a web browser.

## Run using Docker
Build the image:
docker build -t student-task-manager .

Run the container:
docker run -d --name student-task-manager -p 8081:80 student-task-manager

Open:
http://localhost:8081
Testing Jenkins automatic triggering
GitHub Webhook integration test - successful

Trivy security scanning integration is being prepared in Jenkins.
