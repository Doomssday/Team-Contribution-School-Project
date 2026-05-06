using System.Threading.Tasks;
using Dapper;
using MyBackend.interfaces;
using MyBackend.Models;

public class UserQueries : IUserRepository
{
    private readonly IDatabaseService _connection;

    public UserQueries(IDatabaseService connection)
    {
        _connection = connection;
    }
    public async Task<User?> GetUserByEmailAndPassword(string email, string password)
    {
        string query = "SELECT * FROM user WHERE email = @Email AND password = @Password LIMIT 1";
        return await _connection.QueryFirstOrDefaultAsync<User>(query, new { Email = email, Password = password });
    }

    public async Task<User> GetUserById(int user_id)
    {
        string query = "SELECT * FROM user WHERE id = @UserId";
        return await _connection.QuerySingleAsync<User>(query, new { UserId = user_id });
    }

    public async Task CreateUser(string name, string email, string password, string role, string permissions, DateTime birthdate)
    {
        string query = @"INSERT INTO user (name, email, password, role, permissions, birthdate) 
                        Values (@Name, @Email, @Password, @Role, @Permissions, @Birthdate)";
        await _connection.ExecuteAsync(query, new
        {
            Name = name,
            Email = email,
            Password = password,
            Role = role,
            Permissions = permissions,
            Birthdate = birthdate
        });
    }
}