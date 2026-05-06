public class Event
{
    public int Id { get; set; }
    public int RoomId { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public DateTime DateTime { get; set; }
    public string Acces { get; set; }

    public Event(int id, int roomId, string title, string description, DateTime dateTime, string acces)
    {
        Id = id;
        RoomId = roomId;
        Title = title;
        Description = description;
        DateTime = dateTime;
        Acces = acces;
    }
    public Event() { }
}