import React, { useState } from 'react';
import { Project } from '../types';
import { 
  X, 
  Film, 
  Trophy, 
  BookOpen, 
  CheckCircle2, 
  QrCode, 
  Ticket, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Sparkles, 
  Upload, 
  FileCheck, 
  Award,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
  Printer
} from 'lucide-react';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              {project.demoType === 'movie-ticket' && <Film className="w-5 h-5" />}
              {project.demoType === 'ipl-ticket' && <Trophy className="w-5 h-5 text-amber-400" />}
              {project.demoType === 'assignment-submission' && <BookOpen className="w-5 h-5 text-emerald-400" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                  Live Interactive Demo
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium">
                  Active Sandbox
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {project.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {project.demoType === 'movie-ticket' && <MovieTicketDemo />}
          {project.demoType === 'ipl-ticket' && <IplTicketDemo />}
          {project.demoType === 'assignment-submission' && <AssignmentSubmissionDemo />}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 shrink-0">
          <span className="font-mono">
            Simulated Project Component • Built with HTML5, CSS3, JavaScript & Databases
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors cursor-pointer"
          >
            Close Demo
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   1. MOVIE TICKET BOOKING DEMO COMPONENT
   ========================================================================= */
const MovieTicketDemo: React.FC = () => {
  const movies = [
    { id: '1', title: 'Cyber City 2099', genre: 'Sci-Fi / Thriller', rating: 'PG-13', duration: '2h 18m' },
    { id: '2', title: 'The Quantum Heist', genre: 'Action / Adventure', rating: 'R', duration: '1h 54m' },
    { id: '3', title: 'Starlight Odyssey', genre: 'Animation / Fantasy', rating: 'PG', duration: '1h 42m' }
  ];

  const showtimes = ['01:30 PM', '04:45 PM', '07:30 PM', '10:15 PM'];

  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [selectedTime, setSelectedTime] = useState(showtimes[2]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['C4', 'C5']);
  const [addCombo, setAddCombo] = useState(true);
  const [isBooked, setIsBooked] = useState(false);

  // Seat pricing definition
  const seatTiers: Record<string, { tier: string; price: number }> = {
    A: { tier: 'Silver', price: 10 },
    B: { tier: 'Silver', price: 10 },
    C: { tier: 'Gold', price: 14 },
    D: { tier: 'Gold', price: 14 },
    E: { tier: 'VIP Recliner', price: 20 }
  };

  const occupiedSeats = new Set(['A2', 'A6', 'B3', 'B4', 'D1', 'D8', 'E2']);

  const toggleSeat = (seatId: string) => {
    if (occupiedSeats.has(seatId)) return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateSubtotal = () => {
    const seatsTotal = selectedSeats.reduce((acc, seat) => {
      const row = seat.charAt(0);
      return acc + (seatTiers[row]?.price || 12);
    }, 0);
    const comboPrice = addCombo ? 8 : 0;
    return seatsTotal + comboPrice;
  };

  return (
    <div className="space-y-6 text-left">
      {/* Top Controls: Movie & Showtimes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Movie Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Select Movie
          </label>
          <div className="grid grid-cols-3 gap-2">
            {movies.map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedMovie(m)}
                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  selectedMovie.id === m.id
                    ? 'border-blue-500 bg-blue-600/15 text-white'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-xs truncate">{m.title}</div>
                <div className="text-[10px] text-slate-500">{m.genre}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Showtime Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Select Showtime
          </label>
          <div className="grid grid-cols-4 gap-2">
            {showtimes.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-2 px-2 rounded-xl text-xs font-mono font-medium border text-center transition-all cursor-pointer ${
                  selectedTime === time
                    ? 'border-blue-500 bg-blue-600 text-white shadow-md'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Screen & Interactive Seat Matrix */}
      <div className="p-4 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-5">
        {/* Curved Theater Screen */}
        <div className="space-y-1 text-center">
          <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full shadow-[0_4px_16px_rgba(59,130,246,0.6)]" />
          <p className="text-[10px] font-mono tracking-widest uppercase text-slate-400">
            Cinema Screen This Way
          </p>
        </div>

        {/* Seat Grid */}
        <div className="space-y-2.5 max-w-md mx-auto pt-2">
          {['A', 'B', 'C', 'D', 'E'].map(row => {
            const count = row === 'E' ? 6 : 8;
            const tierInfo = seatTiers[row];

            return (
              <div key={row} className="flex items-center justify-center gap-2">
                <span className="w-4 text-xs font-mono font-bold text-slate-400">{row}</span>
                <div className="flex gap-2">
                  {Array.from({ length: count }, (_, i) => i + 1).map(num => {
                    const seatId = `${row}${num}`;
                    const isOccupied = occupiedSeats.has(seatId);
                    const isSelected = selectedSeats.includes(seatId);

                    return (
                      <button
                        key={seatId}
                        onClick={() => toggleSeat(seatId)}
                        disabled={isOccupied}
                        title={`Seat ${seatId} (${tierInfo.tier} - $${tierInfo.price})`}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px] font-mono flex items-center justify-center transition-all cursor-pointer ${
                          isOccupied
                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-800'
                            : isSelected
                            ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/40 border border-emerald-400 scale-105'
                            : 'bg-slate-900 text-slate-300 border border-slate-700/80 hover:border-blue-400 hover:bg-slate-800'
                        }`}
                      >
                        {num}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[10px] font-mono text-slate-400 w-12 text-right">
                  ${tierInfo.price}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded bg-slate-900 border border-slate-700"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded bg-emerald-500 border border-emerald-400"></div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded bg-slate-800"></div>
            <span>Occupied</span>
          </div>
        </div>
      </div>

      {/* Concession Snacks & Order Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer hover:border-slate-700">
          <input
            type="checkbox"
            checked={addCombo}
            onChange={(e) => setAddCombo(e.target.checked)}
            className="w-4 h-4 rounded text-blue-600 focus:ring-0"
          />
          <div className="text-xs">
            <div className="font-semibold text-white">Caramel Popcorn + Large Drink Combo</div>
            <div className="text-slate-400">Special concession bundle (+$8.00)</div>
          </div>
        </label>

        <div className="flex items-center justify-between sm:justify-end gap-4 p-3 rounded-xl bg-slate-950 border border-slate-800">
          <div>
            <div className="text-[11px] text-slate-400 font-mono">
              Seats: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
            </div>
            <div className="text-lg font-bold text-white font-mono">
              Total: ${calculateSubtotal()}
            </div>
          </div>

          <button
            onClick={() => setIsBooked(true)}
            disabled={selectedSeats.length === 0}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold transition-all shadow-md cursor-pointer flex items-center gap-1.5"
          >
            <Ticket className="w-4 h-4" />
            <span>Generate Pass</span>
          </button>
        </div>
      </div>

      {/* Generated Ticket Modal / Banner */}
      {isBooked && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900 border border-blue-500/50 shadow-xl space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-blue-500/20 pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-white text-sm">
                Reservation Confirmed — Ticket #MOV-8942
              </span>
            </div>
            <button
              onClick={() => setIsBooked(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Reset
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block">Movie</span>
              <span className="font-semibold text-white">{selectedMovie.title}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Showtime</span>
              <span className="font-semibold text-white">{selectedTime} (Audi 3)</span>
            </div>
            <div>
              <span className="text-slate-400 block">Allocated Seats</span>
              <span className="font-semibold text-emerald-400">{selectedSeats.join(', ')}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Amount Paid</span>
              <span className="font-semibold text-white">${calculateSubtotal()} (via Supabase)</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
            <span>Scan at Auditorium Turnstile #3</span>
            <div className="flex items-center gap-1 text-blue-400">
              <QrCode className="w-4 h-4" />
              <span>DIGITAL-PASS-VERIFIED</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   2. IPL TICKET BOOKING DEMO COMPONENT
   ========================================================================= */
const IplTicketDemo: React.FC = () => {
  const matches = [
    {
      id: 'm1',
      teams: 'Chennai Super Kings vs Mumbai Indians',
      stadium: 'Wankhede Stadium, Mumbai',
      date: 'May 14, 2026',
      time: '07:30 PM IST',
      color: 'from-amber-500/20 to-blue-500/20'
    },
    {
      id: 'm2',
      teams: 'Royal Challengers Bengaluru vs Kolkata Knight Riders',
      stadium: 'M. Chinnaswamy Stadium, Bengaluru',
      date: 'May 18, 2026',
      time: '07:30 PM IST',
      color: 'from-rose-500/20 to-purple-500/20'
    },
    {
      id: 'm3',
      teams: 'Gujarat Titans vs Delhi Capitals',
      stadium: 'Narendra Modi Stadium, Ahmedabad',
      date: 'May 22, 2026',
      time: '03:30 PM IST',
      color: 'from-blue-500/20 to-red-500/20'
    }
  ];

  const stands = [
    { id: 's1', name: 'Grand Pavilion Terrace', price: 45, view: 'Prime Pitch View', perk: 'Complimentary Snack Box' },
    { id: 's2', name: 'East Stand Fan Gallery', price: 25, view: 'Mid-Wicket Atmosphere', perk: 'Official Fan Flag' },
    { id: 's3', name: 'West Upper Tier', price: 35, view: 'Elevated Stadium Angle', perk: 'Express Security Gate' },
    { id: 's4', name: 'VIP Corporate Lounge', price: 90, view: 'Air-Conditioned Suite', perk: 'Buffet & Dedicated Host' }
  ];

  const [selectedMatch, setSelectedMatch] = useState(matches[0]);
  const [selectedStand, setSelectedStand] = useState(stands[0]);
  const [quantity, setQuantity] = useState(2);
  const [userName, setUserName] = useState('Pavan (Fan)');
  const [isPassGenerated, setIsPassGenerated] = useState(false);

  const totalAmount = selectedStand.price * quantity;

  return (
    <div className="space-y-6 text-left">
      {/* Match Fixture Selection */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Select Match Fixture
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {matches.map(match => (
            <button
              key={match.id}
              onClick={() => setSelectedMatch(match)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedMatch.id === match.id
                  ? 'border-amber-500 bg-amber-500/10 text-white shadow-md'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-amber-400 font-semibold mb-1">
                <Trophy className="w-3 h-3" />
                <span>{match.date}</span>
              </div>
              <div className="font-semibold text-xs leading-snug">{match.teams}</div>
              <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{match.stadium}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stand Selection */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Choose Stadium Stand
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stands.map(stand => (
            <div
              key={stand.id}
              onClick={() => setSelectedStand(stand)}
              className={`p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                selectedStand.id === stand.id
                  ? 'border-blue-500 bg-blue-600/10 text-white'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="font-semibold text-xs text-white">{stand.name}</div>
                <div className="text-[10px] text-slate-400">{stand.view} • {stand.perk}</div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold font-mono text-blue-400">${stand.price}</span>
                <span className="text-[10px] text-slate-500 block">/ ticket</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quantity & Spectator Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-slate-950/80 p-4 rounded-xl border border-slate-800">
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Spectator Name / Booking Holder</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
            placeholder="Your Name"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 block">Tickets</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 text-white font-mono text-sm cursor-pointer"
              >
                -
              </button>
              <span className="w-6 text-center font-mono font-bold text-white text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(8, quantity + 1))}
                className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 text-white font-mono text-sm cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 block font-mono">Total Price</span>
            <span className="text-lg font-bold font-mono text-white">${totalAmount}</span>
          </div>

          <button
            onClick={() => setIsPassGenerated(true)}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer"
          >
            Issue Match Pass
          </button>
        </div>
      </div>

      {/* Official Match Pass Preview */}
      {isPassGenerated && (
        <div className="rounded-2xl border-2 border-amber-500/60 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-5 shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <div>
                <span className="text-xs font-mono font-bold text-amber-400 tracking-wider uppercase">
                  Official IPL Match Day Pass
                </span>
                <h4 className="text-sm font-bold text-white">{selectedMatch.teams}</h4>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                GATE ENTRY CONFIRMED
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Venue & Stadium</span>
              <span className="font-semibold text-white">{selectedMatch.stadium}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Stand Allocation</span>
              <span className="font-semibold text-amber-300">{selectedStand.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Pass Holder</span>
              <span className="font-semibold text-white">{userName} ({quantity} Tickets)</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Total Paid</span>
              <span className="font-semibold text-white">${totalAmount}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
            <span>Gate #4 • Entry Begins 4:30 PM</span>
            <div className="flex items-center gap-1 text-amber-400">
              <QrCode className="w-4 h-4" />
              <span>IPL-TKT-PASS-VALID</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   3. ONLINE ASSIGNMENT SUBMISSION SYSTEM DEMO
   ========================================================================= */
const AssignmentSubmissionDemo: React.FC = () => {
  const [role, setRole] = useState<'student' | 'instructor'>('student');
  
  interface AssignmentItem {
    id: string;
    code: string;
    title: string;
    deadline: string;
    status: 'Pending' | 'Submitted' | 'Graded';
    submittedFileName?: string;
    grade?: string;
    feedback?: string;
  }

  const [assignments, setAssignments] = useState<AssignmentItem[]>([
    {
      id: 'a1',
      code: 'CS-301',
      title: 'Balanced Binary Search Trees & AVL Rotations',
      deadline: 'Tomorrow, 11:59 PM',
      status: 'Submitted',
      submittedFileName: 'pavan_cs301_avl_trees.c',
      grade: '95 / 100',
      feedback: 'Excellent memory allocation & proper rotation pointers implementation.'
    },
    {
      id: 'a2',
      code: 'CS-304',
      title: 'Database Normalization & 3NF SQL Queries',
      deadline: 'Nov 4, 05:00 PM',
      status: 'Pending'
    },
    {
      id: 'a3',
      code: 'CS-307',
      title: 'Fullstack Responsive Web Prototype with MySQL',
      deadline: 'Nov 8, 11:59 PM',
      status: 'Pending'
    }
  ]);

  const [selectedAssignmentId, setSelectedAssignmentId] = useState<string>('a2');
  const [uploadFile, setUploadFile] = useState<string>('db_normalization_queries.sql');
  const [studentNotes, setStudentNotes] = useState<string>('Implemented BCNF decomposition and indexed foreign keys.');
  const [instructorGrade, setInstructorGrade] = useState<string>('98');
  const [instructorFeedback, setInstructorFeedback] = useState<string>('Outstanding query optimization and schema design!');

  const activeAssignment = assignments.find(a => a.id === selectedAssignmentId) || assignments[0];

  const handleStudentSubmit = () => {
    setAssignments(assignments.map(a => {
      if (a.id === activeAssignment.id) {
        return {
          ...a,
          status: 'Submitted',
          submittedFileName: uploadFile
        };
      }
      return a;
    }));
  };

  const handleInstructorGrade = () => {
    setAssignments(assignments.map(a => {
      if (a.id === activeAssignment.id) {
        return {
          ...a,
          status: 'Graded',
          grade: `${instructorGrade} / 100`,
          feedback: instructorFeedback
        };
      }
      return a;
    }));
  };

  return (
    <div className="space-y-6 text-left">
      {/* Role Toggle Switch */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
            System Perspective Switcher
          </span>
          <span className="text-xs text-slate-300">
            Current Mode: <strong className="text-blue-400">{role === 'student' ? 'Student Coursework Submission' : 'Faculty Coursework Evaluation'}</strong>
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setRole('student')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
              role === 'student'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Student Portal
          </button>
          <button
            onClick={() => setRole('instructor')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
              role === 'instructor'
                ? 'bg-emerald-600 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Instructor Portal
          </button>
        </div>
      </div>

      {/* Main Grid: Assignment List & Active Action Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Assignment Queue List */}
        <div className="md:col-span-5 space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Course Assignments
          </label>
          <div className="space-y-2">
            {assignments.map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedAssignmentId(item.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedAssignmentId === item.id
                    ? 'border-blue-500 bg-blue-600/15 text-white shadow-md'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-1 font-mono">
                  <span className="text-blue-400 font-semibold">{item.code}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                    item.status === 'Graded'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : item.status === 'Submitted'
                      ? 'bg-blue-500/20 text-blue-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h5 className="font-semibold text-xs text-slate-200 line-clamp-1">{item.title}</h5>
                <p className="text-[10px] text-slate-500 mt-1">Due: {item.deadline}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Action Panel: Student or Instructor View */}
        <div className="md:col-span-7">
          <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <div>
              <div className="text-[11px] font-mono text-blue-400">{activeAssignment.code}</div>
              <h4 className="text-sm sm:text-base font-bold text-white">{activeAssignment.title}</h4>
              <p className="text-xs text-slate-400 mt-0.5">Deadline: {activeAssignment.deadline}</p>
            </div>

            {/* Student View Panel */}
            {role === 'student' && (
              <div className="space-y-4 border-t border-slate-800/80 pt-3">
                {activeAssignment.status === 'Pending' ? (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-300 font-medium">Select Submission File</label>
                      <div className="p-3 border-2 border-dashed border-slate-700 rounded-xl bg-slate-900/50 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-slate-300 font-mono">
                          <Upload className="w-4 h-4 text-blue-400" />
                          <span>{uploadFile}</span>
                        </div>
                        <span className="text-[10px] text-emerald-400 font-mono">24.5 KB Ready</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-slate-300 font-medium">Submission Notes (Optional)</label>
                      <textarea
                        value={studentNotes}
                        onChange={(e) => setStudentNotes(e.target.value)}
                        rows={2}
                        className="w-full p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                        placeholder="Notes for instructor..."
                      />
                    </div>

                    <button
                      onClick={handleStudentSubmit}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-md cursor-pointer flex items-center justify-center gap-2"
                    >
                      <FileCheck className="w-4 h-4" />
                      <span>Submit Assignment Before Deadline</span>
                    </button>
                  </>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Coursework Successfully Submitted</span>
                    </div>

                    <div className="text-xs text-slate-300 space-y-1">
                      <div><strong className="text-slate-400">Uploaded File:</strong> <span className="font-mono text-blue-400">{activeAssignment.submittedFileName}</span></div>
                      <div><strong className="text-slate-400">Timestamp:</strong> On-time submission recorded</div>
                    </div>

                    {activeAssignment.grade && (
                      <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-emerald-300 flex items-center gap-1">
                            <Award className="w-4 h-4" />
                            Instructor Grade
                          </span>
                          <span className="font-mono font-bold text-white">{activeAssignment.grade}</span>
                        </div>
                        <p className="text-slate-300 text-[11px] italic">"{activeAssignment.feedback}"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Instructor View Panel */}
            {role === 'instructor' && (
              <div className="space-y-4 border-t border-slate-800/80 pt-3">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1">
                  <div className="text-slate-400">Student: <strong>Pavan (B.Tech CSE)</strong></div>
                  <div className="text-slate-400">
                    Attached Artifact: <span className="font-mono text-blue-400">{activeAssignment.submittedFileName || 'No file submitted yet'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 font-semibold">Score (/100)</label>
                    <input
                      type="number"
                      value={instructorGrade}
                      onChange={(e) => setInstructorGrade(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <label className="text-[11px] text-slate-400 font-semibold">Evaluation Rubric</label>
                    <input
                      type="text"
                      value={instructorFeedback}
                      onChange={(e) => setInstructorFeedback(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleInstructorGrade}
                  className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>Publish Grade & Feedback</span>
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
