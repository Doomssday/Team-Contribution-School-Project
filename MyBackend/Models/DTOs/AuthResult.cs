using MyBackend.Models;

namespace MyBackend.Models
{
    public class AuthResult
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public string? Token { get; set; }
        public SafeUserDto? User { get; set; }
    }
}

