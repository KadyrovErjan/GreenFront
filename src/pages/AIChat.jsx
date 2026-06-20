import { useState } from 'react';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { aiChat } from '../store/api';
import { PageHeader } from '../components/PlatformComponents';

export default function AIChat({ variant = 'child' }) {
  const isParent = variant === 'parent-psychologist';
  const [messages, setMessages] = useState([
    { role: 'assistant', text: isParent
      ? 'Здравствуйте! Я AI ассистент — готов поддержать вас в вопросах воспитания и мотивации ребёнка.'
      : 'Привет! Я AI ассистент — твой друг и помощник. Расскажи, какое доброе дело ты сделал сегодня?' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(m => [...m, { role: 'user', text: userMsg }]);
    setLoading(true);
    try {
      const { data } = await aiChat(userMsg, isParent ? 'parent' : 'child');
      setMessages(m => [...m, { role: 'assistant', text: data.reply }]);
    } catch {
      toast.error('Ошибка AI ассистента');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="AI ассистент"
        subtitle={isParent ? 'Поддержка для родителей: мотивация, задания, семейные миссии.' : 'Дружелюбный помощник для заданий, речи и экологии.'}
      />
      {isParent && (
        <div className="psy-disclaimer">
          AI ассистент не заменяет настоящего врача или психолога. В сложной ситуации обратитесь к специалисту (112).
        </div>
      )}
      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.role}`}>
              <div className="message-bubble">{msg.text}</div>
            </div>
          ))}
          {loading && <div className="message assistant"><div className="message-bubble">AI ассистент думает...</div></div>}
        </div>
        <div className="chat-input-area">
          <input className="chat-input" placeholder="Напишите сообщение..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} />
          <button type="button" className="btn btn-primary" onClick={send} disabled={loading}><Send size={18} /></button>
        </div>
      </div>
    </div>
  );
}
