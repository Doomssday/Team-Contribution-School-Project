namespace MyBackend.Models
{
    public class RegisterDto
    {
        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Role { get; set; }
        public string Permissions { get; set; }
        public string Birthdate { get; set; }
    }
}
