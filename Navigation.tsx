
import React, { useState } from 'react';
import { User, Task, Reward, Transaction } from './types';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { 
  Trophy, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Gift, 
  UserPlus,
  Star,
  Users,
  BrainCircuit,
  Target,
  PlusCircle,
  X,
  Heart,
  Rocket,
  Store,
  Trash2,
  AlertTriangle,
  Download,
  Upload,
  Settings,
  Database,
  RefreshCw
} from 'lucide-react';
import { getRewardSuggestions } from './geminiService';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[500] p-4">
      <div className="bg-white rounded-[32px] border-4 border-black p-8 max-w-sm w-full shadow-neobrutalism-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-[#FFEB3B] p-4 rounded-full border-2 border-black shadow-neobrutalism-sm">
            <AlertTriangle size={36} className="text-black" />
          </div>
        </div>
        <h2 className="text-2xl font-black cartoon-title text-center mb-3 tracking-tight">{title}</h2>
        <p className="text-slate-500 font-bold text-center mb-8 leading-relaxed">{message}</p>
        <div className="flex space-x-4">
          <button onClick={onClose} className="flex-1 py-3.5 bg-white text-black font-black rounded-[16px] border-2 border-black shadow-neobrutalism-sm hover:bg-slate-50 transition-all">取消</button>
          <button onClick={() => { onConfirm(); onClose(); }} className="flex-1 py-3.5 bg-rose-500 text-white font-black rounded-[16px] border-2 border-black shadow-neobrutalism-sm hover:bg-rose-600 transition-all">确认删除</button>
        </div>
      </div>
    </div>
  );
};

export const Dashboard = ({ users, transactions, tasks, onEarn }: any) => {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const totalPointsGiven = transactions.reduce((acc: number, curr: any) => curr.type === 'earn' ? acc + curr.amount : acc, 0);
  const chartData = users.filter((u: any) => u.role === 'member').map((u: any) => ({ name: u.name, points: u.points, total: u.totalEarned }));

  const handleAiInsights = async () => {
    setIsAiLoading(true);
    try {
      const activeMembers = users.filter((u: any) => u.role === 'member');
      if (activeMembers.length === 0) return;
      const topUser = activeMembers.sort((a: any, b: any) => b.points - a.points)[0];
      const data = await getRewardSuggestions(topUser.name, `当前积分: ${topUser.points}`);
      setAiSuggestions(data);
    } catch (err) { console.error(err); } finally { setIsAiLoading(false); }
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#FFF176] p-6 rounded-[28px] border-4 border-black shadow-neobrutalism-md">
           <Trophy className="text-[#FFC107] mb-2" />
           <p className="text-xs font-black opacity-60">累计能量</p>
           <p className="text-3xl font-black">{totalPointsGiven}</p>
        </div>
        <div className="bg-[#90CAF9] p-6 rounded-[28px] border-4 border-black shadow-neobrutalism-md">
           <Users className="text-[#2196F3] mb-2" />
           <p className="text-xs font-black opacity-60">小英雄</p>
           <p className="text-3xl font-black">{users.filter((u: any) => u.role === 'member').length}</p>
        </div>
        <div className="bg-[#F48FB1] p-6 rounded-[28px] border-4 border-black shadow-neobrutalism-md">
           <Gift className="text-[#F06292] mb-2" />
           <p className="text-xs font-black opacity-60">愿望达成</p>
           <p className="text-3xl font-black">{transactions.filter((t: any) => t.type === 'spend').length}</p>
        </div>
        <div className="bg-[#A5D6A7] p-6 rounded-[28px] border-4 border-black shadow-neobrutalism-md">
           <Rocket className="text-[#4CAF50] mb-2" />
           <p className="text-xs font-black opacity-60">成长速度</p>
           <p className="text-3xl font-black">飞速</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border-4 border-black shadow-neobrutalism-md">
          <h3 className="text-2xl font-black cartoon-title mb-8 flex items-center tracking-tight">
            <TrendingUp size={32} className="mr-4 text-[#FF9800]" /> 英雄能量排行榜
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <XAxis dataKey="name" axisLine={{stroke: '#000', strokeWidth: 3}} tick={{fontWeight: 900}} />
                <YAxis axisLine={{stroke: '#000', strokeWidth: 3}} tick={{fontWeight: 900}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: '3px solid black', fontWeight: 900}} />
                <Bar dataKey="points" fill="#03A9F4" stroke="#000" strokeWidth={3} radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-[#9C27B0] rounded-[32px] p-8 text-white border-4 border-black shadow-neobrutalism-md relative overflow-hidden group">
           <div className="absolute -top-10 -right-10 opacity-10 rotate-12 group-hover:scale-110 transition-transform"><BrainCircuit size={150} /></div>
           <h3 className="font-black mb-6 cartoon-title flex items-center bg-white/20 p-2 rounded-xl border border-white/30 w-fit text-sm">AI 魔法建议 ✨</h3>
           {!aiSuggestions ? (
             <button onClick={handleAiInsights} disabled={isAiLoading} className="w-full bg-[#FFD600] text-black p-4 rounded-xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-yellow-300 active:translate-y-1 transition-all">
               {isAiLoading ? '魔法生成中...' : '点击获取魔法建议'}
             </button>
           ) : (
             <div className="space-y-4">
               <div className="bg-white/95 text-black p-4 rounded-xl border-2 border-black shadow-neobrutalism-sm">
                  <p className="text-[10px] font-black uppercase text-[#9C27B0] mb-1">推荐任务</p>
                  <p className="font-black leading-tight">{aiSuggestions.tasks[0]?.title}</p>
               </div>
               <button onClick={() => setAiSuggestions(null)} className="text-xs underline opacity-70 font-black">换个魔法咒语</button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export const Tasks = ({ tasks, users, onEarn, onDeleteTask, onAddTask }: any) => {
  const [selectedUser, setSelectedUser] = useState(users.filter((u: any) => u.role === 'member')[0]?.id || '');
  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', points: 50 });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  return (
    <div className="space-y-6 pb-10">
      <div className="bg-white p-6 rounded-[32px] border-4 border-black shadow-neobrutalism-md flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black cartoon-title">积攒能量奖励 ⚡</h1>
          <p className="text-sm text-slate-500 font-bold italic">先选定小英雄，再点击对应任务加分</p>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsAdding(true)} className="bg-[#03A9F4] text-white px-5 py-3 rounded-xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-blue-600 transition-all">发布新任务</button>
          <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)} className="p-3 border-2 border-black rounded-xl font-black bg-white shadow-neobrutalism-sm focus:-translate-y-0.5 transition-transform">
            {users.filter((u: any) => u.role === 'member').map((u: any) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tasks.map((task: any) => (
          <div key={task.id} className="bg-white p-6 rounded-[24px] border-4 border-black shadow-neobrutalism-md group relative hover:-translate-y-1 transition-all">
            <button onClick={() => setConfirmDeleteId(task.id)} className="absolute top-4 right-4 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"><Trash2 size={18} /></button>
            <div className="flex justify-between items-center mb-4">
              <div className="p-2 bg-blue-50 border-2 border-black rounded-lg"><Target className="text-blue-500" /></div>
              <span className="font-black text-2xl text-yellow-500 italic">+{task.points}</span>
            </div>
            <h3 className="font-black mb-6 text-lg tracking-tight">{task.title}</h3>
            <button 
              onClick={() => onEarn(selectedUser, task)} 
              disabled={!selectedUser} 
              className="w-full bg-[#4CAF50] text-white p-4 rounded-xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-green-600 active:translate-y-1 transition-all disabled:opacity-30"
            >
              确认为他加分！
            </button>
          </div>
        ))}
      </div>

      <ConfirmModal isOpen={confirmDeleteId !== null} onClose={() => setConfirmDeleteId(null)} onConfirm={() => onDeleteTask(confirmDeleteId)} title="确认删除任务？" message="该任务将从所有任务列表中移除，已发放的积分不受影响。" />

      {isAdding && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[500] p-4">
          <div className="bg-white p-8 rounded-[40px] border-4 border-black w-full max-w-sm shadow-neobrutalism-lg relative">
            <button onClick={() => setIsAdding(false)} className="absolute top-6 right-6 p-1 border-2 border-black rounded-full hover:bg-slate-50"><X size={20}/></button>
            <h2 className="font-black text-2xl mb-8 cartoon-title underline decoration-blue-400 decoration-8 underline-offset-4">发布新任务 ⚡</h2>
            <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase tracking-widest italic">任务叫什么？</label>
                  <input type="text" placeholder="例如：背诵课文..." className="w-full p-4 border-2 border-black rounded-2xl font-black bg-[#F5F5F5] outline-none focus:bg-white shadow-neobrutalism-sm" onChange={(e) => setNewTask({...newTask, title: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase tracking-widest italic">能量奖励 (PTS)</label>
                  <input type="number" placeholder="50" className="w-full p-4 border-2 border-black rounded-2xl font-black bg-[#F5F5F5] outline-none focus:bg-white shadow-neobrutalism-sm" onChange={(e) => setNewTask({...newTask, points: parseInt(e.target.value)})} />
                </div>
            </div>
            <div className="flex space-x-4 mt-10">
              <button onClick={() => setIsAdding(false)} className="flex-1 p-4 border-2 border-black rounded-2xl font-black hover:bg-slate-50 shadow-neobrutalism-sm">取消</button>
              <button onClick={() => { onAddTask({ id: `t-${Date.now()}`, ...newTask }); setIsAdding(false); }} className="flex-1 p-4 bg-blue-500 text-white rounded-2xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-blue-600 active:translate-y-1 transition-all">确认发布</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Rewards = ({ rewards, users, onSpend, onAddReward, onDeleteReward }: any) => {
  const [selectedUser, setSelectedUser] = useState(users.filter((u: any) => u.role === 'member')[0]?.id || '');
  const [isAdding, setIsAdding] = useState(false);
  const [newReward, setNewReward] = useState({ title: '', cost: 100 });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const currentUser = users.find((u: any) => u.id === selectedUser);

  return (
    <div className="space-y-8 pb-10">
       <div className="bg-white p-6 rounded-[32px] border-4 border-black shadow-neobrutalism-md flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-black cartoon-title">愿望商店 🍭</h1>
            <p className="text-sm text-slate-500 font-bold italic tracking-tight">在这里，能量可以换成真实的奖励！</p>
          </div>
          <div className="flex items-center space-x-4">
             <div className="bg-pink-100 px-5 py-3 rounded-xl border-2 border-black font-black shadow-neobrutalism-sm">
                当前余额：<span className="text-pink-600">{currentUser?.points || 0} pts</span>
             </div>
             <button onClick={() => setIsAdding(true)} className="bg-yellow-400 p-3 px-5 rounded-xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-yellow-300 transition-all">上架新愿望</button>
          </div>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rewards.map((r: any) => (
            <div key={r.id} className="bg-white rounded-[32px] border-4 border-black overflow-hidden group relative flex flex-col shadow-neobrutalism-md hover:-translate-y-1 transition-all">
              <button onClick={() => setConfirmDeleteId(r.id)} className="absolute top-4 right-4 text-rose-500 opacity-0 group-hover:opacity-100 z-10 transition-opacity hover:scale-110"><Trash2 size={18} /></button>
              <div className="h-44 bg-slate-50 border-b-4 border-black flex items-center justify-center">
                <img src={r.imageUrl} className="w-24 h-24 object-contain" alt="" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-black text-xl leading-tight">{r.title}</h3>
                  <span className="text-pink-600 font-black px-3 py-1 bg-pink-50 rounded-lg border-2 border-black shadow-neobrutalism-xs">{r.cost} pts</span>
                </div>
                <button 
                  disabled={!selectedUser || (currentUser?.points || 0) < r.cost} 
                  onClick={() => onSpend(selectedUser, r)} 
                  className="w-full bg-pink-500 text-white p-4 rounded-2xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-pink-600 active:translate-y-1 transition-all disabled:opacity-30"
                >
                  立即兑换礼物
                </button>
              </div>
            </div>
          ))}
       </div>

       {isAdding && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[500] p-4">
          <div className="bg-white p-8 rounded-[40px] border-4 border-black w-full max-w-sm shadow-neobrutalism-lg relative">
            <button onClick={() => setIsAdding(false)} className="absolute top-6 right-6 p-1 border-2 border-black rounded-full hover:bg-slate-50"><X size={20}/></button>
            <h2 className="font-black text-2xl mb-8 cartoon-title underline decoration-pink-400 decoration-8 underline-offset-4">上架新愿望 🎁</h2>
            <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase tracking-widest italic">愿望叫什么？</label>
                  <input type="text" placeholder="例如：乐高、免作业卡..." className="w-full p-4 border-2 border-black rounded-2xl font-black bg-[#F5F5F5] outline-none focus:bg-white shadow-neobrutalism-sm" onChange={(e) => setNewReward({...newReward, title: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase tracking-widest italic">定价 (PTS)</label>
                  <input type="number" placeholder="200" className="w-full p-4 border-2 border-black rounded-2xl font-black bg-[#F5F5F5] outline-none focus:bg-white shadow-neobrutalism-sm" onChange={(e) => setNewReward({...newReward, cost: parseInt(e.target.value)})} />
                </div>
            </div>
            <div className="flex space-x-4 mt-10">
              <button onClick={() => setIsAdding(false)} className="flex-1 p-4 border-2 border-black rounded-2xl font-black hover:bg-slate-50 shadow-neobrutalism-sm">取消</button>
              <button onClick={() => { onAddReward({ id: `r-${Date.now()}`, ...newReward, imageUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=' + newReward.title }); setIsAdding(false); }} className="flex-1 p-4 bg-pink-500 text-white rounded-2xl border-2 border-black font-black shadow-neobrutalism-sm hover:bg-pink-600 active:translate-y-1 transition-all">确认上架</button>
            </div>
          </div>
        </div>
      )}

       <ConfirmModal isOpen={confirmDeleteId !== null} onClose={() => setConfirmDeleteId(null)} onConfirm={() => onDeleteReward(confirmDeleteId)} title="确定下架该愿望？" message="下架后小英雄将无法在商店内看到或兑换该项目。" />
    </div>
  );
};

export const Members = ({ users, setUsers, onDeleteUser, onExport, onImport }: any) => {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [avatarStyle, setAvatarStyle] = useState('adventurer'); // adventurer, big-ears, bottts, avataaars
  const [avatarSeed, setAvatarSeed] = useState(Math.random().toString(36).substring(7));
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const avatarUrl = `https://api.dicebear.com/7.x/${avatarStyle}/svg?seed=${avatarSeed}`;

  const handleAddUser = () => {
    if (!name) return;
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name,
      avatar: avatarUrl,
      points: 0,
      totalEarned: 0,
      role: 'member'
    };
    setUsers((prev: User[]) => [...prev, newUser]);
    setName('');
    setIsAdding(false);
  };

  const shuffleAvatar = () => {
    setAvatarSeed(Math.random().toString(36).substring(7));
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="bg-white p-6 rounded-[32px] border-4 border-black shadow-neobrutalism-md flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black cartoon-title italic tracking-tight">英雄团成员 🚀</h1>
          <p className="text-sm text-slate-500 font-bold">业乐教育中心未来的希望之星们</p>
        </div>
        <button onClick={() => setIsAdding(true)} className="bg-[#FF9800] text-white px-8 py-4 rounded-2xl border-2 border-black font-black shadow-neobrutalism-md hover:bg-[#F57C00] transition-all flex items-center gap-2">
           <UserPlus size={24} /> 邀请新英雄
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {users.map((u: any) => (
          <div key={u.id} className="bg-white p-8 rounded-[40px] border-4 border-black text-center relative hover:-translate-y-2 transition-all shadow-neobrutalism-md group">
            {u.role !== 'admin' && <button onClick={() => setConfirmDeleteId(u.id)} className="absolute top-6 right-6 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"><Trash2 size={24} /></button>}
            <div className="w-28 h-28 bg-yellow-400 rounded-[32px] border-4 border-black mx-auto mb-6 overflow-hidden shadow-neobrutalism-sm group-hover:rotate-6 transition-transform">
               <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-black text-2xl mb-8 cartoon-title italic">{u.name}</h3>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-blue-50 p-4 rounded-2xl border-2 border-black shadow-neobrutalism-xs">
                 <p className="font-black text-[10px] text-blue-600 uppercase tracking-widest mb-1">可用能量</p>
                 <p className="font-black text-2xl">{u.points}</p>
               </div>
               <div className="bg-green-50 p-4 rounded-2xl border-2 border-black shadow-neobrutalism-xs">
                 <p className="font-black text-[10px] text-green-600 uppercase tracking-widest mb-1">荣誉总值</p>
                 <p className="font-black text-2xl">{u.totalEarned}</p>
               </div>
            </div>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[500] p-4">
          <div className="bg-white p-8 md:p-12 rounded-[48px] border-4 border-black w-full max-w-lg shadow-neobrutalism-lg relative overflow-y-auto max-h-[90vh] no-scrollbar">
            <button onClick={() => setIsAdding(false)} className="absolute top-8 right-8 p-1 border-2 border-black rounded-full hover:bg-slate-50 transition-colors"><X size={24}/></button>
            <h2 className="font-black text-3xl mb-10 cartoon-title text-center italic tracking-tighter underline decoration-yellow-400 decoration-8 underline-offset-8">创造你的新英雄形象 🎈</h2>
            
            <div className="space-y-10">
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-3 uppercase tracking-widest italic">1. 登记他的大名</label>
                  <input 
                    type="text" 
                    placeholder="输入名字..." 
                    className="w-full p-5 border-2 border-black rounded-[24px] font-black text-xl bg-[#F5F5F5] outline-none focus:bg-white shadow-neobrutalism-sm transition-all" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-500 mb-6 uppercase tracking-widest italic">2. 挑选一个酷炫造型</label>
                  <div className="flex flex-col items-center">
                    <div className="w-40 h-40 bg-yellow-400 rounded-[40px] border-4 border-black overflow-hidden shadow-neobrutalism-md mb-8 relative group">
                      <img src={avatarUrl} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                      {[
                        { id: 'adventurer', label: '冒险家' },
                        { id: 'big-ears', label: '大耳朵' },
                        { id: 'bottts', label: '小机器人' },
                        { id: 'avataaars', label: '都市范' }
                      ].map(style => (
                        <button 
                          key={style.id}
                          onClick={() => setAvatarStyle(style.id)}
                          className={`px-5 py-2.5 rounded-xl border-2 border-black font-black text-sm transition-all ${avatarStyle === style.id ? 'bg-black text-white' : 'bg-white text-black shadow-neobrutalism-sm hover:-translate-y-1'}`}
                        >
                          {style.label}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={shuffleAvatar}
                      className="flex items-center space-x-2 bg-[#FFEB3B] px-8 py-4 rounded-2xl border-2 border-black font-black text-lg shadow-neobrutalism-sm hover:-translate-y-1 active:translate-y-1 transition-all"
                    >
                      <RefreshCw size={24} />
                      <span>换个面部表情 (Random)</span>
                    </button>
                  </div>
                </div>
            </div>

            <div className="flex space-x-6 mt-16">
              <button onClick={() => setIsAdding(false)} className="flex-1 p-5 border-2 border-black rounded-2xl font-black text-lg shadow-neobrutalism-sm hover:bg-slate-50">以后再说</button>
              <button 
                onClick={handleAddUser} 
                disabled={!name}
                className="flex-1 p-5 bg-green-500 text-white rounded-2xl border-2 border-black font-black text-xl shadow-neobrutalism-sm hover:bg-green-600 disabled:opacity-30 active:translate-y-1 transition-all"
              >
                正式入队！
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-slate-900 text-white p-10 rounded-[40px] border-4 border-black flex flex-col md:flex-row justify-between items-center gap-6 mt-16 shadow-neobrutalism-md relative overflow-hidden group">
         <div className="absolute top-0 right-0 opacity-10 rotate-12 group-hover:rotate-0 transition-transform"><Settings size={150} /></div>
         <div className="relative z-10">
            <h2 className="font-black text-2xl mb-3 cartoon-title italic flex items-center gap-3"><Database className="text-yellow-400" /> 系统管理与存档中心</h2>
            <p className="opacity-60 text-sm font-bold max-w-lg">
               所有英雄数据均实时存储在本地。为了保证数据永不丢失，建议每周进行一次“导出数据”操作。
            </p>
         </div>
         <div className="flex flex-wrap gap-4 relative z-10">
            <button onClick={onExport} className="bg-white text-black px-6 py-3.5 rounded-2xl font-black border-2 border-white flex items-center shadow-neobrutalism-sm hover:-translate-y-1 active:translate-y-1 transition-all"><Download size={22} className="mr-2" /> 导出备份</button>
            <label className="bg-indigo-500 px-6 py-3.5 rounded-2xl font-black border-2 border-indigo-500 flex items-center cursor-pointer shadow-neobrutalism-sm hover:-translate-y-1 active:translate-y-1 transition-all">
               <Upload size={22} className="mr-2" /> 导入恢复数据
               <input type="file" onChange={onImport} className="hidden" />
            </label>
         </div>
      </div>
      <ConfirmModal isOpen={confirmDeleteId !== null} onClose={() => setConfirmDeleteId(null)} onConfirm={() => onDeleteUser(confirmDeleteId)} title="移除该英雄？" message="此操作无法撤销，他的所有能量记录和荣誉勋章都将被永久删除。" />
    </div>
  );
};
