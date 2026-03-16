import React,{useState,lazy,Suspense} from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion,AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventTimeline from '../components/EventTimeline';
import MemoryCard from '../components/MemoryCard';
import AchievementCelebration from '../components/AchievementCelebration';

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  sentence:()=>faker.lorem?.sentence?.()||"Life milestone",
  paragraph:()=>faker.lorem?.paragraph?.()||"A memorable moment in life",
  pastDate:()=>faker.date?.past?.()?.toISOString?.()||new Date().toISOString(),
  int:(o=>({min:1,max:10}))=>faker.number?.int?.(o)||Math.floor(Math.random()*10)+1
};

const generateEvents=(c=12)=>Array.from({length:c},()=>({
  id:fake.uuid(),
  title:fake.sentence(),
  description:fake.paragraph(),
  date:fake.pastDate().split('T')[0],
  image:"https://images.pexels.com/photos/8283955/pexels-photo-8283955.jpeg",
  type:['milestone','photo','audio','location'][fake.int({min:0,max:3})]
}));

const FooterLazy=lazy(()=>import('../components/Footer'));

export default function EventsMilestones(){
  const[events,setEvents]=useState(()=>generateEvents(8));
  const[showForm,setShowForm]=useState(false);
  const[selected,setSelected]=useState(null);
  const[newEvent,setNewEvent]=useState({title:'',description:'',date:'',type:'milestone'});
  const[showCelebration,setShowCelebration]=useState(false);
  const[user,setUser]=useState({name:"Alex Doe",avatar:"https://placehold.co/150x150/e2e8f0/64748b?text=User"});

  const navLinks=[
    {route:'/',label:'Home'},
    {route:'/photos',label:'Photo Memories'},
    {route:'/voice-notes',label:'Voice Notes'},
    {route:'/locations',label:'Location Memories'},
    {route:'/events',label:'Milestones'},
    {route:'/documentary',label:'Documentary Studio'},
    {route:'/profile',label:'Profile'}
  ];

  const handleCreate=()=>{
    if(!newEvent.title.trim())return;
    const e={id:fake.uuid(),...newEvent,date:newEvent.date||new Date().toISOString().split('T')[0],image:"https://images.pexels.com/photos/8283955/pexels-photo-8283955.jpeg"};
    setEvents(p=>[e,...p]);
    setNewEvent({title:'',description:'',date:'',type:'milestone'});
    setShowForm(false);
    setShowCelebration(true);
  };

  const handleDelete=id=>setEvents(p=>p.filter(x=>x.id!==id));

  return(
    <div className="min-h-screen bg-[#2C143B] font-['Inter']">
      <Header user={user} navLinks={navLinks} onLogout={()=>setUser(null)}/>
      
      <main className="container mx-auto px-4 py-12">
        <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}} className="text-center mb-12">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white mb-4">Life Milestones</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Celebrate every chapter of your journey in cinematic detail.</p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-16">
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="flex justify-center">
            <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>setShowForm(true)} className="bg-[#FFB454] text-[#2C143B] px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-[#FFB454]/30">Add New Milestone</motion.button>
          </motion.div>

          <EventTimeline events={events} onEventSelect={setSelected}/>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0,6).map((e,i)=>{
              const cardData={type:e.type,mediaUrl:e.image,title:e.title,caption:e.description,date:e.date,onClick:()=>setSelected(e)};
              return <MemoryCard key={e.id} {...cardData}/>;
            })}
          </div>
        </div>
      </main>

      <Suspense fallback={<div className="h-32"/>}>
        <FooterLazy footerLinks={navLinks}/>
      </Suspense>

      <AnimatePresence>
        {showForm&&(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={()=>setShowForm(false)}>
            <motion.div initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}} className="bg-[#2C143B] rounded-2xl p-6 w-full max-w-md shadow-2xl ring-1 ring-white/10" onClick={e=>e.stopPropagation()}>
              <h2 className="font-['Playfair_Display'] text-2xl text-white mb-4">New Milestone</h2>
              <input value={newEvent.title} onChange={e=>setNewEvent({...newEvent,title:e.target.value})} placeholder="Title" className="w-full px-4 py-2 bg-black/20 border border-white/10 rounded-2xl text-white placeholder-white/50 mb-3"/>
              <textarea value={newEvent.description} onChange={e=>setNewEvent({...newEvent,description:e.target.value})} placeholder="Description" rows={3} className="w-full px-4 py-2 bg-black/20 border border-white/10 rounded-2xl text-white placeholder-white/50 mb-3"/>
              <input type="date" value={newEvent.date} onChange={e=>setNewEvent({...newEvent,date:e.target.value})} className="w-full px-4 py-2 bg-black/20 border border-white/10 rounded-2xl text-white mb-4"/>
              <div className="flex gap-3">
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={handleCreate} className="flex-1 bg-[#FFB454] text-[#2C143B] py-2 rounded-2xl font-semibold">Save</motion.button>
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={()=>setShowForm(false)} className="flex-1 bg-white/10 text-white py-2 rounded-2xl">Cancel</motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selected&&(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={()=>setSelected(null)}>
            <motion.div initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}} className="bg-[#2C143B] rounded-2xl p-6 w-full max-w-lg shadow-2xl ring-1 ring-white/10" onClick={e=>e.stopPropagation()}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-['Playfair_Display'] text-2xl text-white">{selected.title}</h3>
                <motion.button whileHover={{scale:1.1}} whileTap={{scale:0.9}} onClick={()=>setSelected(null)}><Icons.X className="w-5 h-5 text-white"/></motion.button>
              </div>
              <img src={selected.image} alt={selected.title} className="w-full h-48 object-cover rounded-2xl mb-4" onError={e=>e.target.src='https://placehold.co/600x400/5C295A/FFB454?text=Event'}/>
              <p className="text-gray-300 mb-4">{selected.description}</p>
              <p className="text-[#FFB454] text-sm mb-4">{selected.date}</p>
              <div className="flex gap-3">
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={()=>{handleDelete(selected.id);setSelected(null)}} className="flex-1 bg-red-600 text-white py-2 rounded-2xl">Delete</motion.button>
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={()=>setSelected(null)} className="flex-1 bg-white/10 text-white py-2 rounded-2xl">Close</motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{showCelebration&&<AchievementCelebration type="milestone" stat={{label:"Milestones Captured",value:events.length}}/>}</AnimatePresence>
    </div>
  );
}