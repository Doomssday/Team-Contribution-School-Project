using MyBackend.interfaces;
using MyBackend.Models;
using Microsoft.AspNetCore.Mvc;

namespace MyBackend.Controllers
{

    [ApiController]
    [Route("Tekst")]
    public class TextingController
    {
        private readonly ITextingRepository _repository;

        public TextingController(ITextingRepository repository)
        {
            _repository = repository;
        }
        /// <summary>
        /// Retrieves all text messages exchanged between the current user and a target user.
        /// If no messages are found, a default informational message is returned.
        /// </summary>
        /// <param name="currentUserId">The ID of the current user requesting the messages.</param>
        /// <param name="targetUserId">The ID of the user whose conversation with the current user is requested.</param>
        /// <returns>A list of text messages between the two users.</returns>
        [HttpGet("GetTekst")]
        public async Task<IResult> GetTexts(int currentUserId, int targetUserId)
        {
            List<Tekst> messages = await _repository.GetTexts(currentUserId, targetUserId);
            if (!messages.Any())
            {
                messages.Add(new Tekst
                {
                    Id = 0,
                    Text = "there are no texts yet",
                    SenderId = targetUserId,
                    ReceiverId = currentUserId,
                    Timestamp = DateTime.UtcNow
                });
            }

            return Results.Ok(messages);
        }
        /// <summary>
        /// Sends a text message from the current user to a target user.
        /// </summary>
        /// <param name="currentUserId">The ID of the user sending the message.</param>
        /// <param name="targetUserId">The ID of the user receiving the message.</param>
        /// <param name="message">The content of the text message.</param>
        /// <returns>An OK result if the message was sent successfully.</returns>
        [HttpPost("SendTekst")]
        public async Task<IResult> SendText(int currentUserId, int targetUserId, string message)
        {
            await _repository.SendText(currentUserId, targetUserId, message);

            return Results.Ok();
        }
        /// <summary>
        /// Retrieves all text conversation threads for the current user.
        /// </summary>
        /// <param name="currentUserId">The ID of the user whose text threads are requested.</param>
        /// <returns>A list of users representing active text threads.</returns>
        [HttpGet("MyTextThreads")]
        public async Task<IResult> MyTextThreads(int currentUserId)
        {
            List<User> messages = await _repository.MyTextThreads(currentUserId);

            return Results.Ok(messages);
        }
    }
}
