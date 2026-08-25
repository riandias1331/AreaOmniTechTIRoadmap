        -- Create a new database
        CREATE DATABASE SchoolDB;

        -- Use the new database
        USE SchoolDB;

        -- Create a table for students
        CREATE TABLE Students (
            StudentID INT PRIMARY KEY,
            FirstName VARCHAR(50),
            LastName VARCHAR(50),
            BirthDate DATE
        );

        -- Create a table for courses
        CREATE TABLE Courses (
            CourseID INT PRIMARY KEY,
            CourseName VARCHAR(100),
            Credits INT
        );

        -- Create a table for enrollments
        CREATE TABLE Enrollments (
            EnrollmentID INT PRIMARY KEY,
            StudentID INT,
            CourseID INT,
            EnrollmentDate DATE,
            FOREIGN KEY (StudentID) REFERENCES Students(StudentID),
            FOREIGN KEY (CourseID) REFERENCES Courses(CourseID)
        );

-- 2

        CREATE TABLE Students (
            StudentID INT NOT NULL,
            FirstName VARCHAR(50),
            LastName VARCHAR(50),
            BirthDate DATE
        );

        -- Create a table for courses
        CREATE TABLE Courses (
            CourseID INT PRIMARY KEY,
            CourseName VARCHAR(100),
            Credits INT
        );

        -- Create a table for enrollments
        CREATE TABLE Enrollments (
            EnrollmentID INT PRIMARY KEY,
            StudentID INT,
            CourseID INT,
            EnrollmentDate DATE,
            FOREIGN KEY (StudentID) REFERENCES Students(StudentID),
            FOREIGN KEY (CourseID) REFERENCES Courses(CourseID)
        );