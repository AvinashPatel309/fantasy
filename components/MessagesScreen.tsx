import { useState, useEffect } from 'react';
import { ArrowLeft, Bell, Trophy, AlertCircle, CheckCircle, MoreVertical, Trash2, Mail, MailOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useNotificationData } from '../src/services/user.service';
import type { Screen } from '../App';

interface Message {
  id: number;
  type: 'success' | 'info' | 'warning' | 'reward';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface MessagesScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function MessagesScreen({ onNavigate }: MessagesScreenProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const { mutate: getNotifications, isPending } = useNotificationData();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [menuPosition, setMenuPosition] = useState<{ top: number; right: number } | null>(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        getNotifications(
          {},
          {
            onSuccess: (data) => {
              if (Array.isArray(data)) {
                const types = ['reward', 'success', 'warning', 'info'] as const;

                const formatted = data.map((item: any, index: number) => ({
                  id: index + 1,
                  type: types[Math.floor(Math.random() * types.length)],
                  title: item.title,
                  message: item.message,
                  time: getTimeAgo(item.time),
                  read: false,
                }));
                setMessages(formatted);
              } else {
                toast.error("No notifications found");
              }
            },
            onError: (err: any) => {
              console.error(err);
              toast.error("Failed to load notifications");
            },
          }
        );
      } catch (error) {
        console.error(error);
        toast.error("Error fetching notifications");
      }
    };

    fetchNotifications();
  }, []);

  const getTimeAgo = (timeString: string) => {
    const time = new Date(timeString.replace(" ", "T"));
    const now = new Date();
    const diff = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (isNaN(diff) || diff < 0) return "just now";

    const units = [
      { label: "year", seconds: 31536000 },
      { label: "month", seconds: 2592000 },
      { label: "day", seconds: 86400 },
      { label: "hour", seconds: 3600 },
      { label: "minute", seconds: 60 },
      { label: "second", seconds: 1 },
    ];

    for (const unit of units) {
      const value = Math.floor(diff / unit.seconds);
      if (value >= 1) {
        return `${value} ${unit.label}${value > 1 ? "s" : ""} ago`;
      }
    }

    return "just now";
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'reward':
        return <Trophy className="w-5 h-5" />;
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'reward':
        return 'bg-gradient-to-br from-[#fcbf49] to-[#f77f00]';
      case 'success':
        return 'bg-gradient-to-br from-[#009C1A] to-[#007a14]';
      case 'warning':
        return 'bg-gradient-to-br from-[#f77f00] to-[#e63946]';
      default:
        return 'bg-gradient-to-br from-[#e63946] to-[#c52a36]';
    }
  };

  const handleMenuClick = (messageId: number, event: React.MouseEvent<HTMLButtonElement>) => {
    if (activeMenu === messageId) {
      setActiveMenu(null);
      setMenuPosition(null);
    } else {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + 5,
        right: window.innerWidth - rect.right
      });
      setActiveMenu(messageId);
    }
  };

  const toggleRead = (id: number) => {
    setMessages(messages.map(msg =>
      msg.id === id ? { ...msg, read: !msg.read } : msg
    ));
    const message = messages.find(m => m.id === id);
    if (message) {
      toast.success(message.read ? 'Marked as unread' : 'Marked as read');
    }
    setActiveMenu(null);
    setMenuPosition(null);
  };

  const deleteMessage = (id: number) => {
    setMessages(messages.filter(msg => msg.id !== id));
    toast.success('Message deleted');
    setActiveMenu(null);
    setMenuPosition(null);
  };

  const markAllAsRead = () => {
    setMessages(messages.map(msg => ({ ...msg, read: true })));
    toast.success('All messages marked as read');
  };

  const deleteAllRead = () => {
    const unreadMessages = messages.filter(msg => !msg.read);
    setMessages(unreadMessages);
    toast.success('All read messages deleted');
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="min-h-screen bg-[#0f0f1e] text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="w-10 h-10 rounded-xl bg-white/5 backdrop-blur-md flex items-center justify-center hover:bg-white/10 transition-all active:scale-95 border border-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-white/60">
                  {unreadCount} unread {unreadCount === 1 ? 'message' : 'messages'}
                </p>
              )}
            </div>
          </div>

          {/* Bell Icon with Badge */}
          <div className="relative">
            <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
              <Bell className="w-5 h-5 text-white" />
            </div>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#e63946] to-[#f77f00] rounded-full flex items-center justify-center text-xs border-2 border-[#1a1a2e]">
                {unreadCount}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {messages.length > 0 && (
          <div className="px-4 pb-4 flex gap-2">
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex-1 px-3 py-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center gap-2">
                <MailOpen className="w-4 h-4" />
                <span className="text-xs">Mark All Read</span>
              </div>
            </button>
            <button
              onClick={deleteAllRead}
              disabled={messages.filter(m => m.read).length === 0}
              className="flex-1 px-3 py-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                <span className="text-xs">Clear Read</span>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Messages List */}
      <div className="p-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: index * 0.05 }}
              className={`relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md rounded-2xl p-4 border transition-all ${message.read ? 'border-white/5' : 'border-[#e63946]/30'
                }`}
            >
              {/* Unread Indicator */}
              {!message.read && (
                <div className="absolute top-4 right-12 w-2 h-2 bg-[#e63946] rounded-full animate-pulse"></div>
              )}

              {/* Three Dots Menu Button */}
              <div className="absolute top-4 right-4">
                <button
                  onClick={(e) => handleMenuClick(message.id, e)}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all active:scale-95"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-3 pr-8">
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl ${getIconBg(message.type)} flex items-center justify-center flex-shrink-0`}>
                  {getIcon(message.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className={`mb-1 ${!message.read ? 'text-white' : 'text-white/80'}`}>
                    {message.title}
                  </h3>
                  <p className={`text-sm mb-2 ${!message.read ? 'text-white/70' : 'text-white/50'}`}>
                    {message.message}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">{message.time}</span>
                    {!message.read && (
                      <span className="text-xs text-[#e63946] px-2 py-0.5 bg-[#e63946]/10 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Global Dropdown Menu - Rendered at root level */}
      <AnimatePresence>
        {activeMenu !== null && menuPosition && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998]"
              onClick={() => {
                setActiveMenu(null);
                setMenuPosition(null);
              }}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              style={{
                position: 'fixed',
                top: `${menuPosition.top}px`,
                right: `${menuPosition.right}px`,
              }}
              className="w-48 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-[9999]"
            >
              <button
                onClick={() => toggleRead(activeMenu)}
                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-white/5 transition-all text-left"
              >
                {messages.find(m => m.id === activeMenu)?.read ? (
                  <>
                    <Mail className="w-4 h-4 text-white/60" />
                    <span className="text-sm">Mark as Unread</span>
                  </>
                ) : (
                  <>
                    <MailOpen className="w-4 h-4 text-white/60" />
                    <span className="text-sm">Mark as Read</span>
                  </>
                )}
              </button>
              <button
                onClick={() => deleteMessage(activeMenu)}
                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#e63946]/10 transition-all text-left text-[#e63946]"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-sm">Delete</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Empty State (if no messages) */}
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
            <Bell className="w-10 h-10 text-white/30" />
          </div>
          <h3 className="text-white/60 mb-2">No notifications yet</h3>
          <p className="text-white/40 text-sm text-center">
            You'll see notifications here when you join contests or win prizes
          </p>
        </div>
      )}
    </div>
  );
}
