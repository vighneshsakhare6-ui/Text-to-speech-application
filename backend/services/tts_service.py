import edge_tts


async def generate_speech(text, voice, output_path):
    """
    Convert text into speech and save it as an MP3 file.
    """

    communicate = edge_tts.Communicate(text, voice)

    await communicate.save(output_path)

    return output_path