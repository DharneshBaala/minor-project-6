# Blog REST API (Week 06 Minor Project)

## Project Overview
A RESTful backend API built with Node.js and Express.js that enables users to manage blog posts using full CRUD (Create, Read, Update, Delete) operations with persistent JSON file storage, input validation, and structured error handling.

## Technologies Used
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework for routing and middleware
- **File System (`fs`)** - Persistent JSON data storage

## API Endpoints

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `POST` | `/posts` | Create a new blog post | `201`, `400` |
| `GET` | `/posts` | Retrieve all blog posts (supports `?category=`) | `200` |
| `GET` | `/posts/:id` | Retrieve a single blog post by ID | `200`, `404` |
| `PUT` | `/posts/:id` | Update an existing blog post | `200`, `400`, `404` |
| `DELETE` | `/posts/:id` | Delete a blog post by ID | `200`, `404` |

