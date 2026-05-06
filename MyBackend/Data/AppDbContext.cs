using Microsoft.EntityFrameworkCore;
using MyBackend.Models;

namespace MyBackend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        // public DbSet<Event> Events { get; set; }
        // public DbSet<Calander> Calanders { get; set; }
        // public DbSet<Room> Rooms { get; set; }
        // public DbSet<RoomBooking> RoomBookings { get; set; }
        // public DbSet<EventAttendee> EventAttendees { get; set; }
        // public DbSet<OfficeAttendant> OfficeAttendants { get; set; }
    }
}
