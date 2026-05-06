public class EventRequest
{
    public int Id { get; set; }
    public int? RoomId { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public DateTime DateTime { get; set; }
    public string? Acces { get; set; }
}