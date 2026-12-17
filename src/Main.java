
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
