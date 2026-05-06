using MyBackend.Models;

namespace MyBackend.interfaces;

public interface IUserRepository
{
    Task<User?> GetUserByEmailAndPassword(string email, string password);
    Task<User> GetUserById(int userId);
    Task CreateUser(string name, string email, string password, string role, string permissions, DateTime birthdate);
}

