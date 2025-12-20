# RAG Chatbot Integration Guide

## Overview
The Physical AI Book now includes an intelligent RAG (Retrieval-Augmented Generation) chatbot that helps users navigate the documentation and answer questions about robotics, ROS 2, and Physical AI concepts.

## Features

### Current Implementation
- ✅ **Floating Chat Widget**: Always accessible from any page
- ✅ **Modern UI**: Glassmorphism design matching the site theme
- ✅ **Keyword-Based Responses**: Smart responses for common topics
- ✅ **Suggested Questions**: Quick-start prompts for users
- ✅ **Responsive Design**: Works on all devices
- ✅ **Dark Mode Support**: Seamless theme switching
- ✅ **Typing Indicators**: Natural conversation feel
- ✅ **Message History**: Maintains conversation context

### Topics Covered
- ROS 2 Architecture and concepts
- URDF robot modeling
- Gazebo simulation
- Python development with ROS 2
- Physical AI fundamentals

## Integration with RAG Backend

### Option 1: OpenAI API Integration

Replace the `generateResponse` function in `src/components/RAGChatbot/index.tsx`:

```typescript
const handleSendMessage = async () => {
  if (!inputValue.trim()) return;

  const userMessage: Message = {
    id: Date.now().toString(),
    text: inputValue,
    sender: 'user',
    timestamp: new Date(),
  };

  setMessages((prev) => [...prev, userMessage]);
  setInputValue('');
  setIsTyping(true);

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: inputValue,
        history: messages,
      }),
    });

    const data = await response.json();
    
    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: data.response,
      sender: 'bot',
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, botResponse]);
  } catch (error) {
    console.error('Error:', error);
    const errorMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: 'Sorry, I encountered an error. Please try again.',
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, errorMessage]);
  } finally {
    setIsTyping(false);
  }
};
```

### Option 2: LangChain Integration

Create a backend API endpoint:

```python
# api/chat.py
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.chat_models import ChatOpenAI
from langchain.chains import ConversationalRetrievalChain

# Initialize your vector store with documentation
embeddings = OpenAIEmbeddings()
vectorstore = Chroma(persist_directory="./chroma_db", embedding_function=embeddings)

# Create the chain
llm = ChatOpenAI(temperature=0.7, model_name="gpt-4")
qa_chain = ConversationalRetrievalChain.from_llm(
    llm=llm,
    retriever=vectorstore.as_retriever(),
    return_source_documents=True
)

def chat(query: str, history: list):
    result = qa_chain({"question": query, "chat_history": history})
    return {
        "response": result["answer"],
        "sources": [doc.metadata for doc in result["source_documents"]]
    }
```

### Option 3: Local RAG with Ollama

For a completely local solution:

```typescript
const handleSendMessage = async () => {
  // ... user message handling ...

  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama2',
        prompt: `Context: You are an AI assistant for a Physical AI and Robotics book. 
        User question: ${inputValue}
        Answer:`,
        stream: false,
      }),
    });

    const data = await response.json();
    // Handle response...
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## Environment Variables

Create a `.env.local` file:

```env
# OpenAI
OPENAI_API_KEY=your_api_key_here

# Custom API
NEXT_PUBLIC_API_URL=https://your-api.com/chat

# Ollama (local)
OLLAMA_BASE_URL=http://localhost:11434
```

## Customization

### Changing Colors

Edit `src/components/RAGChatbot/styles.module.css`:

```css
.chatbotToggle {
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}
```

### Adding More Suggested Questions

Edit `src/components/RAGChatbot/index.tsx`:

```typescript
const suggestedQuestions = [
  'What is ROS 2?',
  'How do I create a URDF model?',
  'Tell me about Gazebo simulation',
  'How to use Python with ROS 2?',
  'Your new question here',
];
```

### Customizing Bot Personality

Modify the initial message and response style in the component.

## Testing

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **Test the chatbot:**
   - Click the floating chat button (bottom-right)
   - Try suggested questions
   - Test custom queries
   - Verify mobile responsiveness

3. **Check console for errors:**
   - Open browser DevTools
   - Monitor Network tab for API calls
   - Check Console for any errors

## Deployment Considerations

### Static Site (Current Setup)
- Chatbot works with keyword matching
- No backend required
- Fast and reliable

### With Backend API
- Deploy API separately (Vercel, AWS Lambda, etc.)
- Update API endpoint in chatbot component
- Add CORS configuration
- Implement rate limiting

### Security
- Never expose API keys in frontend code
- Use environment variables
- Implement authentication if needed
- Add rate limiting to prevent abuse

## Future Enhancements

- [ ] Vector database integration for semantic search
- [ ] Citation of source chapters
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Code snippet execution
- [ ] Diagram generation
- [ ] Conversation export
- [ ] User feedback system

## Troubleshooting

### Chatbot not appearing
- Check if `Root.tsx` is properly configured
- Verify no CSS conflicts
- Check browser console for errors

### Styling issues
- Clear browser cache
- Check dark mode compatibility
- Verify CSS module imports

### API connection issues
- Verify API endpoint URL
- Check CORS configuration
- Validate API key
- Monitor network requests

## Support

For issues or questions:
- Check the documentation
- Review console errors
- Test in different browsers
- Verify all dependencies are installed

## License

This chatbot component is part of the Physical AI Book project and follows the same license.
