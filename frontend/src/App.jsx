import { useState, useEffect } from 'react';
     import io from 'socket.io-client';

     const socket = io('http://localhost:4000');

     function App() {
       const [messages, setMessages] = useState([]);
       const [message, setMessage] = useState('');
       const [username, setUsername] = useState('');

       useEffect(() => {
         socket.on('chat message', (msg) => {
           setMessages((prevMessages) => [...prevMessages, msg]);
         });

         return () => {
           socket.off('chat message');
         };
       }, []);

       const sendMessage = (e) => {
         e.preventDefault();
         if (message && username) {
           socket.emit('chat message', { username, text: message });
           setMessage('');
         }
       };

       return (
         <div className="container mx-auto p-4 max-w-2xl">
           <h1 className="text-2xl font-bold mb-4">Chat Sederhana</h1>
           <div className="mb-4">
             <input
               type="text"
               value={username}
               onChange={(e) => setUsername(e.target.value)}
               placeholder="Masukkan nama Anda"
               className="border p-2 w-full mb-2"
             />
           </div>
           <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4">
             {messages.map((msg, index) => (
               <div key={index} className="mb-2">
                 <span className="font-bold">{msg.username}: </span>
                 <span>{msg.text}</span>
               </div>
             ))}
           </div>
           <form onSubmit={sendMessage} className="flex gap-2">
             <input
               type="text"
               value={message}
               onChange={(e) => setMessage(e.target.value)}
               placeholder="Ketik pesan..."
               className="border p-2 flex-grow"
             />
             <button
               type="submit"
               className="bg-blue-500 text-white px-4 py-2 rounded"
             >
               Kirim
             </button>
           </form>
         </div>
       );
     }

     export default App;