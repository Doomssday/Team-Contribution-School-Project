namespace MyBackend.Models
{
    public class User
    {
        // Parameterless constructor required by EF Core when it can't bind to a parameterized constructor
        public User() { }

        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Role { get; set; }
        public string Permissions { get; set; }
        public string Birthdate { get; set; }

        public User(int id, string name, string email, string password, string role, string perms, string birthdate)
        {
            Id = id;
            Name = name;
            Email = email;
            Password = password;
            Role = role;
            Permissions = perms;
            Birthdate = birthdate;
        }
    }
}