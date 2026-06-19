# Student Enrollment Form using JsonPowerDB

## Description

Student Enrollment Form is a web-based application developed using HTML, CSS, JavaScript, Bootstrap, jQuery, and JsonPowerDB (JPDB).

The project stores student information in the **STUDENT-TABLE** relation of **SCHOOL-DB** database. The application allows users to save new student records, update existing records, and reset the form according to the requirements specified in the Login2Explore Micro Project.

The primary key used in this project is **Roll Number**.

---

## Table of Contents

1. Description
2. Benefits of using JsonPowerDB
3. Scope of Functionalities
4. Input Fields
5. Release History
6. Project Status
7. Sources

---

## Benefits of using JsonPowerDB

* Simple and lightweight database solution
* High performance and low latency
* Schema-free database
* Easy REST API based integration
* Fast development cycle
* Supports real-time applications
* Simplifies CRUD operations
* No need for complex database configuration

---

## Scope of Functionalities

### Save Operation

* Enter Roll Number.
* If Roll Number does not exist, user can enter student details.
* Save button stores data in JsonPowerDB.

### Update Operation

* If Roll Number already exists, data is automatically fetched.
* User can modify details.
* Update button updates the record.

### Reset Operation

* Clears all fields.
* Returns focus to Roll Number field.
* Restores initial form state.

---

## Input Fields

| Field Name      | Type        |
| --------------- | ----------- |
| Roll No         | Primary Key |
| Full Name       | Text        |
| Class           | Text        |
| Birth Date      | Date        |
| Address         | Text        |
| Enrollment Date | Date        |

Database Name: SCHOOL-DB

Relation Name: STUDENT-TABLE

Primary Key: Roll No

---

## Release History

### Version 1.0

* Created Student Enrollment Form UI.
* Connected application with JsonPowerDB.
* Implemented Save functionality.
* Implemented Update functionality.
* Added Reset functionality.
* Added form validation.
* Published project on GitHub.

---

## Project Status

Project Completed

This project was developed as a micro project for Login2Explore JsonPowerDB training program.

---

## Screenshots

### Student Enrollment Form

![Student Form](screenshorts/1.png)

------------------



![JPDB](screenshorts/2.png)

----------------------------------------------------
![JPDB](screenshorts/3.png)

------------------------------------------------------

![JPDB](screenshorts/4.png)

---------------------------------------------------
### JsonPowerDB Database

![JPDB](screenshorts/5.png)

## Sources

* JsonPowerDB Documentation
* Login2Explore Training Materials
* Bootstrap Documentation
* jQuery Documentation
* GitHub Documentation

---

## Author

Anish Rawat

