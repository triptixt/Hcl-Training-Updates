<<<<<<< HEAD
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

class InvalidAgeException extends Exception {
    public InvalidAgeException(String message) {
        super(message);
    }
}

class CourseFullException extends Exception {
    public CourseFullException(String message) {
        super(message);
    }
}

abstract class Person {
    private final String name;
    private final int age;

    protected Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() {
        return name;
    }

    public int getAge() {
        return age;
    }

    public abstract String getDetails();
}

class Student extends Person {
    private final int studentId;
    private final List<String> enrolledCourses;
    static int studentCount = 0;

    public Student(String name, int age, int studentId) throws InvalidAgeException {
        super(name, age);
        if (age < 18) {
            throw new InvalidAgeException("Invalid age");
        }
        this.studentId = studentId;
        this.enrolledCourses = new ArrayList<>();
        studentCount++;
    }

    public int getStudentId() {
        return studentId;
    }

    public void enrollCourse(String courseName) {
        if (courseName != null && !courseName.isBlank() && !enrolledCourses.contains(courseName)) {
            enrolledCourses.add(courseName);
        }
    }

    public List<String> getEnrolledCourses() {
        return Collections.unmodifiableList(enrolledCourses);
    }

    @Override
    public String getDetails() {
        return "Student ID: " + studentId
                + ", Name: " + getName()
                + ", Age: " + getAge()
                + ", Courses: " + enrolledCourses;
    }

    static class Course {
        private final String courseName;
        private final int capacity;

        public Course(String courseName, int capacity) {
            this.courseName = courseName;
            this.capacity = capacity;
        }

        public String getCourseName() {
            return courseName;
        }

        public int getCapacity() {
            return capacity;
        }
    }
}

public class Main {
    private static final String URL = "jdbc:mysql://localhost:3306/university_db";
    private static final String USER = "root";
    private static final String PASSWORD = "Tripti@123";

    private static Connection con;

    static void addStudent(String name, int age, int id) {
        try {
            Student student = new Student(name, age, id);

            String sql = "INSERT INTO students (student_id, name, age) VALUES (?, ?, ?)";
            try (PreparedStatement ps = con.prepareStatement(sql)) {
                ps.setInt(1, student.getStudentId());
                ps.setString(2, student.getName());
                ps.setInt(3, student.getAge());
                ps.executeUpdate();
            }

            System.out.println("Student added successfully");
        } catch (InvalidAgeException e) {
            System.out.println("Invalid age");
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    static void enrollStudent(int studentId, String courseName) {
        String courseSql = "SELECT course_name, capacity FROM courses WHERE course_name = ?";
        String countSql = "SELECT COUNT(*) FROM enrollments WHERE course_name = ?";
        String studentSql = "SELECT student_id, name, age FROM students WHERE student_id = ?";
        String dupSql = "SELECT 1 FROM enrollments WHERE student_id = ? AND course_name = ?";
        String insertSql = "INSERT INTO enrollments (student_id, course_name) VALUES (?, ?)";

        try {
            Student.Course course;
            try (PreparedStatement psCourse = con.prepareStatement(courseSql)) {
                psCourse.setString(1, courseName);
                try (ResultSet rsCourse = psCourse.executeQuery()) {
                    if (!rsCourse.next()) {
                        System.out.println("Course not found");
                        return;
                    }
                    course = new Student.Course(
                            rsCourse.getString("course_name"),
                            rsCourse.getInt("capacity")
                    );
                }
            }

            int enrolledCount;
            try (PreparedStatement psCount = con.prepareStatement(countSql)) {
                psCount.setString(1, course.getCourseName());
                try (ResultSet rsCount = psCount.executeQuery()) {
                    rsCount.next();
                    enrolledCount = rsCount.getInt(1);
                }
            }

            if (enrolledCount >= course.getCapacity()) {
                throw new CourseFullException("Course is full");
            }

            Student student;
            try (PreparedStatement psStudent = con.prepareStatement(studentSql)) {
                psStudent.setInt(1, studentId);
                try (ResultSet rsStudent = psStudent.executeQuery()) {
                    if (!rsStudent.next()) {
                        System.out.println("Student not found");
                        return;
                    }
                    student = new Student(
                            rsStudent.getString("name"),
                            rsStudent.getInt("age"),
                            rsStudent.getInt("student_id")
                    );
                }
            }

            try (PreparedStatement psDup = con.prepareStatement(dupSql)) {
                psDup.setInt(1, studentId);
                psDup.setString(2, courseName);
                try (ResultSet rsDup = psDup.executeQuery()) {
                    if (rsDup.next()) {
                        System.out.println("Already enrolled");
                        return;
                    }
                }
            }

            try (PreparedStatement psInsert = con.prepareStatement(insertSql)) {
                psInsert.setInt(1, studentId);
                psInsert.setString(2, courseName);
                psInsert.executeUpdate();
            }

            student.enrollCourse(courseName);
            System.out.println("Enrolled successfully");
        } catch (CourseFullException e) {
            System.out.println("Course is full");
        } catch (InvalidAgeException | SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    static void viewAll() {
        String sql = "SELECT s.student_id, s.name, s.age, "
                + "GROUP_CONCAT(c.course_name ORDER BY c.course_name SEPARATOR ', ') AS courses "
                + "FROM students s "
                + "LEFT JOIN enrollments e ON s.student_id = e.student_id "
                + "LEFT JOIN courses c ON e.course_name = c.course_name "
                + "GROUP BY s.student_id, s.name, s.age "
                + "ORDER BY s.student_id";

        try (PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                String courses = rs.getString("courses");
                if (courses == null) {
                    courses = "";
                }

                System.out.println(
                        "Student ID: " + rs.getInt("student_id")
                                + ", Name: " + rs.getString("name")
                                + ", Age: " + rs.getInt("age")
                                + ", Courses: [" + courses + "]"
                );
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    static void deleteStudent(int studentId) {
        String checkSql = "SELECT student_id FROM students WHERE student_id = ?";
        String deleteEnrollments = "DELETE FROM enrollments WHERE student_id = ?";
        String deleteStudent = "DELETE FROM students WHERE student_id = ?";

        try {
            try (PreparedStatement psCheck = con.prepareStatement(checkSql)) {
                psCheck.setInt(1, studentId);
                try (ResultSet rs = psCheck.executeQuery()) {
                    if (!rs.next()) {
                        System.out.println("Student not found");
                        return;
                    }
                }
            }

            try (PreparedStatement psDelEnroll = con.prepareStatement(deleteEnrollments)) {
                psDelEnroll.setInt(1, studentId);
                psDelEnroll.executeUpdate();
            }

            try (PreparedStatement psDelStudent = con.prepareStatement(deleteStudent)) {
                psDelStudent.setInt(1, studentId);
                psDelStudent.executeUpdate();
            }

            System.out.println("Student deleted successfully");
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }

    public static void main(String[] args) {
        try (Connection connection = DriverManager.getConnection(URL, USER, PASSWORD);
             Scanner sc = new Scanner(System.in)) {

            con = connection;

            if (!sc.hasNextInt()) {
                return;
            }
            int n = sc.nextInt();
            sc.nextLine();

            for (int i = 0; i < n; i++) {
                if (!sc.hasNextLine()) {
                    break;
                }
                String line = sc.nextLine().trim();
                if (line.isEmpty()) {
                    i--;
                    continue;
                }

                String[] parts = line.split("\\s+", 3);
                String command = parts[0];

                switch (command) {
                    case "ADD": {
                        String[] addParts = line.split("\\s+");
                        if (addParts.length < 4) {
                            System.out.println("Invalid operation");
                            break;
                        }
                        String name = addParts[1];
                        int age = Integer.parseInt(addParts[2]);
                        int id = Integer.parseInt(addParts[3]);
                        addStudent(name, age, id);
                        break;
                    }
                    case "ENROLL": {
                        if (parts.length < 3) {
                            System.out.println("Invalid operation");
                            break;
                        }
                        int studentId = Integer.parseInt(parts[1]);
                        String courseName = parts[2].trim();
                        enrollStudent(studentId, courseName);
                        break;
                    }
                    case "VIEW_ALL":
                        viewAll();
                        break;
                    case "DELETE": {
                        if (parts.length < 2) {
                            System.out.println("Invalid operation");
                            break;
                        }
                        int deleteId = Integer.parseInt(parts[1].trim());
                        deleteStudent(deleteId);
                        break;
                    }
                    default:
                        System.out.println("Invalid operation");
                        break;
                }
            }
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }
}
=======

import java.sql.*;

public class Main {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/college";
        String user = "root";
        String password = "Tripti@123";

        try (Connection connection =
                     DriverManager.getConnection(url, user, password)) {

            System.out.println("Connection established successfully!");
            System.out.println(connection);

            // Creating Statement
            Statement statement = connection.createStatement();
            ResultSet resultSet = statement.executeQuery("select * from stu12");
            while (resultSet.next()){
                System.out.println(resultSet.getInt("id"));
                System.out.println(resultSet.getString("name"));
                System.out.println(resultSet.getInt("marks"));
            }

        }
        catch (SQLException e){
            System.out.println(e.getMessage());
        }
    }
}
>>>>>>> 4f4b34d13365e073dc560d9811f15ea7c9874732
