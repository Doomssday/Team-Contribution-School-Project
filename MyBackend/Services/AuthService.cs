using MyBackend.interfaces;
using MyBackend.Models;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;

    public AuthService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<AuthResult> LoginAsync(string email, string password)
    {
        var user = await _userRepository.GetUserByEmailAndPassword(email, password);

        if (user == null)
        {
            return new AuthResult
            {
                Success = false,
                Message = "Invalid email or password.",
                Token = null,
                User = null
            };
        }

        var safeUser = new SafeUserDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            Role = user.Role,
            Permissions = user.Permissions,
            Birthdate = user.Birthdate
        };

        return new AuthResult
        {
            Success = true,
            Message = "Login successful.",
            Token = user.Email,
            User = safeUser
        };
    }

    public async Task<AuthResult> RegisterAsync(RegisterDto dto)
    {
        if (dto == null)
        {
            return new AuthResult
            {
                Success = false,
                Message = "Empty request body.",
                Token = null,
                User = null
            };
        }

        var name = dto.Name ?? string.Empty;
        var email = dto.Email ?? string.Empty;
        var password = dto.Password ?? string.Empty;
        var role = string.IsNullOrWhiteSpace(dto.Role) ? "USER" : dto.Role;
        var permissions = dto.Permissions ?? string.Empty;
        DateTime birthdate = DateTime.Now;
        if (!string.IsNullOrWhiteSpace(dto.Birthdate) && DateTime.TryParse(dto.Birthdate, out var dt))
            birthdate = dt;

        // Basic validation
        if (string.IsNullOrWhiteSpace(name) || string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
        {
            return new AuthResult
            {
                Success = false,
                Message = "name, email and password are required.",
                Token = null,
                User = null
            };
        }

        // Create user via repository
        try
        {
            await _userRepository.CreateUser(name, email, password, role, permissions, birthdate);
            return new AuthResult
            {
                Success = true,
                Message = "User created.",
                Token = null,
                User = null
            };
        }
        catch (Exception ex)
        {
            return new AuthResult
            {
                Success = false,
                Message = ex.Message,
                Token = null,
                User = null
            };
        }
    }
}

