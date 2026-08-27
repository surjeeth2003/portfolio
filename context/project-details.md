# Personal Project Details

## Purpose

This file contains only independent and personal projects.

Do not include projects or workstreams completed as part of the HashedIn by Deloitte internship.

Internship work is documented separately in:

context/experience.md

---

# Project Priority

## 1. Dynamic Price Prediction in E-commerce

This is the flagship project for Portfolio V1.

It should receive the richest case-study treatment.

## 2. AI-Powered Developer Observability & Incident Assistant

This is the second personal project.

It should also have a detailed technical presentation.

Future independent projects can be added to this file later.

---

# Dynamic Price Prediction in E-commerce

## Type

Independent personal project.

## Portfolio Priority

Flagship project for V1.

## Problem Area

E-commerce pricing prediction using machine learning and an end-to-end application workflow.

## Technology

- Python
- Flask
- Scikit-learn
- Pandas
- NumPy
- MySQL
- Jenkins
- JIRA

## Engineering Work

The project included:

- Exploratory data analysis
- Feature engineering
- Model development
- Model evaluation
- Flask-based application development
- MySQL integration
- Scalable software architecture
- Agile/JIRA workflow
- Jenkins CI/CD pipeline
- Automated build-test-deploy process

## Verified Result

Reported prediction accuracy:

96%

Do not add additional metrics unless explicitly verified.

Do not invent:

- Dataset size
- RMSE
- MAE
- Precision
- Recall
- Latency
- Number of users
- Production traffic
- Revenue impact

## Portfolio Narrative

The case study should communicate that the project extended beyond training a machine learning model in a notebook.

The engineering story should demonstrate an end-to-end workflow:

Data
↓
Exploratory Analysis
↓
Feature Engineering
↓
Model Development
↓
Evaluation
↓
Flask Application
↓
MySQL
↓
Jenkins CI/CD

This flow should only be represented as a conceptual summary of verified work.

Do not add architecture components that are not documented.

## Suggested Case Study Structure

1. Overview
2. Problem area
3. Technical approach
4. Data analysis and feature engineering
5. Model development and evaluation
6. Application architecture
7. CI/CD and engineering workflow
8. Verified result
9. Technologies used

## Assets

TODO:

Add verified screenshots, repository links, or live deployment links if available.

Do not generate fake product screenshots.

---

# AI-Powered Developer Observability & Incident Assistant

## Type

Independent production-style engineering project.

## Problem

Modern distributed applications generate logs, metrics, and incidents across multiple services.

The goal of this platform is to monitor those signals, detect anomalies, correlate incidents, and provide context-aware explanations of probable root causes and remediation steps.

## Technology

- Java
- Spring Boot
- Python
- FastAPI
- React
- TypeScript
- PostgreSQL
- Redis
- Apache Kafka
- OpenAI API
- pgvector
- OpenTelemetry
- Docker
- AWS

## Architecture

The platform uses Kafka as an event backbone for processing application events and incident-related information.

It includes:

- Monitoring of logs and metrics
- Anomaly detection
- Cross-service incident correlation
- Retrieval-Augmented Generation
- Semantic search over historical incident data
- LLM-generated root-cause explanations
- Suggested remediation steps

## RAG System

pgvector is used as the vector database for semantic search.

The OpenAI API is used for:

- Embeddings
- LLM-based explanations

The goal is to ground explanations in historical incident information instead of producing generic responses.

## Deployment

The system is containerized with Docker and deployed on AWS.

## Frontend

A React and TypeScript frontend surfaces:

- Alerts
- Incident information
- Explanations
- Suggested remediation

## Portfolio Narrative

This project should communicate:

- Distributed system observability
- Event-driven architecture
- Incident analysis
- Semantic retrieval
- RAG
- AI-assisted root-cause analysis
- Production-oriented deployment

## Suggested Case Study Structure

1. Overview
2. The observability problem
3. System architecture
4. Event and incident processing
5. Detection and correlation
6. RAG workflow
7. Root-cause explanation
8. Deployment
9. Technologies used

## Assets

TODO:

Add verified:

- Architecture diagrams
- Product screenshots
- Repository link
- Live demo link

Do not fabricate screenshots or architecture details.