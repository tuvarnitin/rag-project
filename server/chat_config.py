from utilities import RAGChatbot

chatbot = RAGChatbot(
    llm_provider="groq",
    api_key=None,
    chunk_size=500,
    chunk_overlap=50,
    top_k=10,
    top_n=3
)