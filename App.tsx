
import React, { useState, useEffect } from 'react';
import { Dashboard, Tasks, Rewards, Members } from './Navigation';
import { User, Task, Reward, Transaction } from './types';
import { 
  Trophy, Target, Store, Users, History, PlusCircle, BrainCircuit, Search
} from 'lucide-react';

const INITIAL_USERS: User[] = [
  { id: 'admin', name: '管理员老师', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Teacher', points: 0, totalEarned: 0, role: 'admin' },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: '完成今日数学作业', description: '准确率达到90%以上', points: 100, category: 'education', icon: 'Book' },
  { id: 't2', title: '主动整理玩具/书架', description: '物品归位整齐', points: 50, category: 'household', icon: 'Home' },
  { id: 't3', title: '背诵一篇新诗/课文', description: '流利且有感情', points: 80, category: 'education', icon: 'Mic' },
];

const INITIAL_REWARDS: Reward[] = [
  { id: 'r1', title: '30分钟iPad时间', description: '可自选游戏或视频', cost: 150, stock: 99, imageUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=ipad' },
  { id: 'r2', title: '兑换一颗美味扭蛋', description: '到前台领取', cost: 200, stock: 99, imageUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=candy' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSaving, setIsSaving] = useState(false);
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('zenreward_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('zenreward_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [rewards, setRewards] = useState<Reward[]>(() => {
    const saved = localStorage.getItem('zenreward_rewards');
    return saved ? JSON.parse(saved) : INITIAL_REWARDS;
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('zenreward_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  // 自动持久化
  useEffect(() => {
    setIsSaving(true);
    localStorage.setItem('zenreward_users', JSON.stringify(users));
    localStorage.setItem('zenreward_tasks', JSON.stringify(tasks));
    localStorage.setItem('zenreward_rewards', JSON.stringify(rewards));
    localStorage.setItem('zenreward_transactions', JSON.stringify(transactions));
    const timer = setTimeout(() => setIsSaving(false), 800);
    return () => clearTimeout(timer);
  }, [users, tasks, rewards, transactions]);

  const handleEarnPoints = (userId: string, task: Task) => {
    if (!userId) {
      alert("请先选择一位小英雄！");
      return;
    }
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, points: u.points + task.points, totalEarned: u.totalEarned + task.points } : u));
    setTransactions(prev => [{ 
      id: `trx-${Date.now()}`, 
      userId, 
      type: 'earn', 
      amount: task.points, 
      description: `完成任务: ${task.title}`, 
      timestamp: Date.now() 
    }, ...prev]);
  };

  const handleSpendPoints = (userId: string, reward: Reward) => {
    const user = users.find(u => u.id === userId);
    if (user && user.points >= reward.cost) {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, points: u.points - reward.cost } : u));
      setTransactions(prev => [{ 
        id: `trx-${Date.now()}`, 
        userId, 
        type: 'spend', 
        amount: reward.cost, 
        description: `兑换奖励: ${reward.title}`, 
        timestamp: Date.now() 
      }, ...prev]);
      return true;
    }
    return false;
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': 
        return <Dashboard users={users} transactions={transactions} tasks={tasks} onEarn={handleEarnPoints} />;
      case 'tasks': 
        return <Tasks 
          tasks={tasks} 
          users={users} 
          onEarn={handleEarnPoints} 
          onDeleteTask={(id: string) => setTasks(prev => prev.filter(t => t.id !== id))} 
          onAddTask={(t: Task) => setTasks(prev => [t, ...prev])} 
        />;
      case 'rewards': 
        return <Rewards 
          rewards={rewards} 
          users={users} 
          onSpend={handleSpendPoints} 
          onAddReward={(r: Reward) => setRewards(prev => [r, ...prev])} 
          onDeleteReward={(id: string) => setRewards(prev => prev.filter(r => r.id !== id))} 
        />;
      case 'members': 
        return <Members 
          users={users} 
          setUsers={setUsers} 
          onDeleteUser={(id: string) => setUsers(prev => prev.filter(u => u.id !== id))} 
          onExport={() => {
            const data = { users, tasks, rewards, transactions };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const a = document.createElement('a'); 
            a.href = URL.createObjectURL(blob); 
            a.download = `业乐英雄数据备份_${new Date().toLocaleDateString()}.json`; 
            a.click();
          }} 
          onImport={(e: any) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader(); 
            reader.onload = (ev) => {
              try {
                const data = JSON.parse(ev.target?.result as string);
                if (data.users) { 
                  setUsers(data.users); 
                  setTasks(data.tasks); 
                  setRewards(data.rewards); 
                  setTransactions(data.transactions || []); 
                  alert('数据恢复成功！'); 
                }
              } catch (err) {
                alert('导入失败，请检查文件格式。');
              }
            }; 
            reader.readAsText(file);
          }} 
        />;
      case 'history': 
        return (
          <div className="p-8 bg-white border-4 border-black rounded-[40px] shadow-neobrutalism-md">
            <h1 className="text-3xl font-black mb-8 italic cartoon-title tracking-tight underline decoration-purple-400 decoration-8 underline-offset-4">光荣历史记录 📖</h1>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              {transactions.length === 0 ? (
                <p className="text-slate-400 font-black italic py-10 text-center text-xl">目前还没有英雄事迹被记录...</p>
              ) : (
                transactions.map(t => {
                  const user = users.find(u => u.id === t.userId);
                  return (
                    <div key={t.id} className="p-5 border-4 border-black rounded-2xl flex justify-between items-center bg-slate-50 hover:bg-white transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-yellow-400 rounded-xl border-2 border-black flex items-center justify-center font-black">
                          {user?.name[0]}
                        </div>
                        <div>
                           <p className="font-black text-lg">{t.description}</p>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                             {user?.name} · {new Date(t.timestamp).toLocaleString()}
                           </p>
                        </div>
                      </div>
                      <span className={`text-2xl font-black italic ${t.type === 'earn' ? 'text-green-600' : 'text-red-600'}`}>
                        {t.type === 'earn' ? '+' : '-'}{t.amount}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#FFF9E6] p-4 text-slate-900 overflow-hidden font-sans">
      <aside className="w-72 bg-white border-4 border-black flex flex-col rounded-[40px] shadow-neobrutalism-md mr-6 overflow-hidden">
        <div className="p-8 bg-[#FFD600] border-b-4 border-black text-center relative group">
          <Trophy size={48} className="mx-auto mb-3 text-white fill-orange-500 group-hover:scale-125 transition-transform duration-300" />
          <h1 className="font-black text-xl cartoon-title italic tracking-tighter">业乐教育中心</h1>
          <p className="text-[10px] font-black uppercase opacity-60 tracking-[0.2em] mt-1">英雄成就系统</p>
        </div>
        <nav className="flex-1 p-6 space-y-4 overflow-y-auto no-scrollbar">
          <SidebarBtn active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} label="成长乐园" color="bg-[#4CAF50]" icon={<Target size={24}/>} />
          <SidebarBtn active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} label="积攒能量" color="bg-[#03A9F4]" icon={<PlusCircle size={24}/>} />
          <SidebarBtn active={activeTab === 'rewards'} onClick={() => setActiveTab('rewards')} label="愿望商店" color="bg-[#F06292]" icon={<Store size={24}/>} />
          <SidebarBtn active={activeTab === 'members'} onClick={() => setActiveTab('members')} label="英雄档案" color="bg-[#FF9800]" icon={<Users size={24}/>} />
          <SidebarBtn active={activeTab === 'history'} onClick={() => setActiveTab('history')} label="成长印记" color="bg-[#9C27B0]" icon={<History size={24}/>} />
        </nav>
        <div className="p-6 border-t-4 border-black bg-slate-50 flex items-center justify-between">
           <div className="flex items-center space-x-3">
             <div className={`w-3 h-3 rounded-full ${isSaving ? 'bg-yellow-400 animate-pulse' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]'}`}></div>
             <span className="text-[10px] font-black opacity-40 uppercase tracking-tighter">本地数据安全</span>
           </div>
           <Search size={16} className="opacity-20" />
        </div>
      </aside>
      <main className="flex-1 flex flex-col h-full">
        <header className="h-24 bg-white border-4 border-black px-10 flex items-center justify-between rounded-[40px] mb-6 shadow-neobrutalism-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400"></div>
          <div>
            <h2 className="text-2xl font-black italic cartoon-title tracking-tight">✨ 英雄成长管理控制台</h2>
            <p className="text-xs font-bold text-slate-400">欢迎回来，超级老师！今天又有哪位宝贝表现出色？</p>
          </div>
          <div className="flex items-center space-x-4 bg-slate-50 p-2 pr-6 rounded-[24px] border-2 border-black shadow-neobrutalism-sm hover:-translate-y-0.5 transition-transform cursor-pointer">
            <div className="w-12 h-12 bg-yellow-400 border-2 border-black rounded-2xl overflow-hidden shadow-neobrutalism-xs">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Teacher" alt="Teacher" />
            </div>
            <div>
              <p className="font-black text-sm">超级老师</p>
              <p className="text-[10px] font-black opacity-40 uppercase">管理者</p>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const SidebarBtn = ({ active, onClick, label, color, icon }: any) => (
  <button 
    onClick={onClick} 
    className={`w-full p-5 rounded-2xl border-2 border-black flex items-center space-x-4 transition-all group ${active ? `${color} text-white -translate-y-1 shadow-neobrutalism-sm` : 'bg-white hover:bg-slate-50 shadow-none'}`}
  >
    <div className={`transition-transform group-hover:scale-110 ${active ? 'scale-110' : ''}`}>{icon}</div>
    <span className="font-black text-lg tracking-tight">{label}</span>
  </button>
);

export default App;
