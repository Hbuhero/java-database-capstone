# Section 1: Architecture Summary
This Spring Boot application uses both MVC and REST controllers. Thymeleaf templates are used for the Admin and Doctor dashboards made with HTML, CSS and Javascript, while REST APIs serve all other modules using JSON responses. The application interacts with two databases: MySQL (for patient, doctor, appointment, and admin data) and MongoDB (for prescriptions). All controllers route requests through a common service layer, which in turn delegates to the appropriate repositories. MySQL uses JPA entities while MongoDB uses document models.

# Section 2: Flow of data and control
1. User accesses AdminDashboard or Appointment pages.
2. The action is routed to the appropriate Thymeleaf or REST controller.
3. The controller calls the service layer which performs the required request and return the response
4. The service layer delegates to appropriate repositories for data(MongoDB or MySql)
5. MySql database is used for data objects with relationships like patient, doctor, appointment, and admin. They are save as JPA Entities
6. MongoDB database is used to save data object such as Prescriptions which has very complex relationships and dynamic nature
7. This architecture allows proper performance with separation of concern easier for debugging and monitoring
