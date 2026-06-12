import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  Check,
  X,
  Plus,
  Sparkles,
  Trash2,
  Database,
  BookOpen,
  ImagePlus,
  ChevronRight,
  Users,
  Package,
  AlertTriangle,
  Layers,
  ClipboardList,
  Zap
} from 'lucide-react';
import { Rarity, Category } from '../types';

interface TempSticker {
  name: string;
  number: string;
  rarity: Rarity;
  category: Category;
  marketPrice: number;
}

const RARITY_OPTIONS: { value: Rarity; label: string; color: string }[] = [
  { value: 'Common', label: 'Comum', color: 'text-slate-400' },
  { value: 'Rare', label: 'Rara', color: 'text-blue-500' },
  { value: 'Legendary', label: 'Lendária', color: 'text-amber-500' },
];

const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: 'Player', label: 'Jogador' },
  { value: 'Stadium', label: 'Estádio' },
  { value: 'Logo', label: 'Escudo / Logo' },
  { value: 'Special', label: 'Especial' },
];

const StepIndicator = ({ step, current }: { step: number; current: number }) => (
  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black transition-all duration-300 ${
    step < current
      ? 'bg-emerald-500 text-white'
      : step === current
      ? 'bg-primary text-white shadow-lg shadow-primary/30'
      : 'bg-slate-100 dark:bg-slate-800 text-muted-foreground border border-border'
  }`}>
    {step < current ? <Check size={12} /> : step}
  </div>
);

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">
    {children}
  </label>
);

const SelectField = ({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full h-10 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

// --------------- NAV SIDEBAR ---------------
const NAV_ITEMS = [
  { id: 'overview', label: 'Visão Geral', icon: Layers },
  { id: 'suggestions', label: 'Sugestões', icon: ClipboardList, badge: true },
  { id: 'create', label: 'Criar Álbum', icon: BookOpen },
];

const AdminPanel = () => {
  const { suggestedAlbums, approveAlbum, rejectAlbum, createAlbumDirectly, albums, t } = useApp();
  const [activeSection, setActiveSection] = useState('overview');

  // Album form state
  const [albumName, setAlbumName] = useState('');
  const [albumDesc, setAlbumDesc] = useState('');
  const [albumImagePreview, setAlbumImagePreview] = useState('');
  const [albumImageBase64, setAlbumImageBase64] = useState('');
  const [albumSections, setAlbumSections] = useState('');
  const [stickersList, setStickersList] = useState<TempSticker[]>([]);
  const [createStep, setCreateStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generator
  const [genPrefix, setGenPrefix] = useState('BRA');
  const [genStart, setGenStart] = useState('1');
  const [genEnd, setGenEnd] = useState('10');
  const [genRarity, setGenRarity] = useState<Rarity>('Common');
  const [genCategory, setGenCategory] = useState<Category>('Player');
  const [genPrice, setGenPrice] = useState('2.50');

  // Manual sticker
  const [manualCode, setManualCode] = useState('');
  const [manualName, setManualName] = useState('');
  const [manualRarity, setManualRarity] = useState<Rarity>('Common');
  const [manualCategory, setManualCategory] = useState<Category>('Player');
  const [manualPrice, setManualPrice] = useState('2.50');

  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const showToast = (type: 'success' | 'error', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  };

  // --- Image upload handler ---
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setAlbumImageBase64(result);
      setAlbumImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  // --- Generator ---
  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const start = parseInt(genStart);
    const end = parseInt(genEnd);
    const price = parseFloat(genPrice) || 2.5;
    if (isNaN(start) || isNaN(end) || start > end || end - start > 200) return;
    const newStickers: TempSticker[] = [];
    for (let i = start; i <= end; i++) {
      const num = `${genPrefix} ${String(i).padStart(2, '0')}`;
      if (stickersList.some((s) => s.number === num)) continue;
      newStickers.push({
        number: num,
        name: `${CATEGORY_OPTIONS.find(c => c.value === genCategory)?.label ?? genCategory} ${genPrefix} ${i}`,
        rarity: genRarity,
        category: genCategory,
        marketPrice: price,
      });
    }
    setStickersList((prev) => [...prev, ...newStickers]);
    showToast('success', `${newStickers.length} figurinhas geradas!`);
  };

  // --- Manual add ---
  const handleAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim() || !manualName.trim()) return;
    if (stickersList.some((s) => s.number === manualCode.trim().toUpperCase())) {
      showToast('error', 'Código já existente na lista.');
      return;
    }
    setStickersList((prev) => [
      ...prev,
      {
        number: manualCode.trim().toUpperCase(),
        name: manualName.trim(),
        rarity: manualRarity,
        category: manualCategory,
        marketPrice: parseFloat(manualPrice) || 2.5,
      },
    ]);
    setManualCode('');
    setManualName('');
  };

  const removeSticker = (number: string) =>
    setStickersList((prev) => prev.filter((s) => s.number !== number));

  const clearAll = () => {
    if (window.confirm('Limpar toda a lista de figurinhas?')) setStickersList([]);
  };

  // --- Publish ---
  const handlePublish = () => {
    if (!albumName.trim() || !albumDesc.trim() || stickersList.length === 0) return;
    const parsedSections = albumSections
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((name) => ({ name, stickerNumbers: [] as string[] }));
    if (parsedSections.length === 0) parsedSections.push({ name: 'Geral', stickerNumbers: [] });
    stickersList.forEach((sticker, idx) => {
      parsedSections[idx % parsedSections.length].stickerNumbers.push(sticker.number);
    });

    createAlbumDirectly(
      {
        name: albumName,
        description: albumDesc,
        imageUrl: albumImageBase64 || 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&q=80&w=400&h=300',
        sections: parsedSections,
        totalPossible: stickersList.length,
      },
      stickersList
    );

    setAlbumName('');
    setAlbumDesc('');
    setAlbumImagePreview('');
    setAlbumImageBase64('');
    setAlbumSections('');
    setStickersList([]);
    setCreateStep(1);
    showToast('success', 'Álbum publicado com sucesso! Já está disponível na plataforma.');
    setActiveSection('overview');
  };

  const rarityBadgeClass = (r: Rarity) =>
    r === 'Legendary'
      ? 'bg-amber-500/10 text-amber-600 border-amber-300/30 dark:text-amber-400'
      : r === 'Rare'
      ? 'bg-blue-500/10 text-blue-600 border-blue-300/30 dark:text-blue-400'
      : 'bg-slate-100 dark:bg-slate-800 text-muted-foreground border-border';

  // ——— OVERVIEW stats ———
  const totalOfficial = albums.filter((a) => !a.isSuggested).length;
  const totalPending = suggestedAlbums.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen p-4 md:p-8 lg:p-10 max-w-7xl mx-auto"
    >
      {/* ——— TOAST ——— */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl flex items-center gap-2 ${
              toast.type === 'success'
                ? 'bg-emerald-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {toast.type === 'success' ? <Check size={16} /> : <AlertTriangle size={16} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ——— HEADER ——— */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary">
            <Shield size={20} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black font-display uppercase italic text-foreground leading-none">
              {t('admin.title')}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">{t('admin.subtitle')}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ——— SIDEBAR NAV ——— */}
        <nav className="lg:w-56 shrink-0">
          <div className="bg-card border border-border rounded-2xl p-2 flex flex-row lg:flex-col gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-bold w-full transition-all duration-200 relative ${
                  activeSection === id
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon size={16} />
                <span className="hidden sm:block">{label}</span>
                {badge && suggestedAlbums.length > 0 && (
                  <span className="ml-auto bg-amber-500 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center leading-none">
                    {suggestedAlbums.length}
                  </span>
                )}
                {activeSection === id && <ChevronRight size={14} className="ml-auto hidden lg:block" />}
              </button>
            ))}
          </div>
        </nav>

        {/* ——— MAIN CONTENT ——— */}
        <div className="flex-1 min-w-0 space-y-6">
          <AnimatePresence mode="wait">

            {/* === OVERVIEW === */}
            {activeSection === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Álbuns Oficiais', value: totalOfficial, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-200 dark:border-blue-900' },
                    { label: 'Sugestões Pendentes', value: totalPending, icon: ClipboardList, color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-200 dark:border-amber-900' },
                    { label: 'Figurinhas na Plataforma', value: albums.reduce((acc, a) => acc + a.stickers.length, 0), icon: Package, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-200 dark:border-emerald-900' },
                  ].map(({ label, value, icon: Icon, color, bg }) => (
                    <Card key={label} className={`glass-card border ${bg}`}>
                      <CardContent className="p-5 flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center ${color} border`}>
                          <Icon size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
                          <p className="text-3xl font-black text-foreground leading-none mt-0.5">{value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Albums list overview */}
                <Card className="glass-card bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-base text-foreground flex items-center gap-2">
                      <BookOpen size={16} className="text-primary" /> Álbuns Cadastrados
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {albums.length === 0 ? (
                      <div className="py-10 text-center text-muted-foreground text-xs">
                        Nenhum álbum cadastrado ainda.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {albums.map((album) => (
                          <div key={album.id} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-border hover:border-primary/30 transition-colors">
                            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-border bg-muted">
                              <img src={album.imageUrl} alt={album.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-foreground truncate">{album.name}</p>
                              <p className="text-[11px] text-muted-foreground truncate">{album.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-xs font-black text-primary">{album.stickers.length}</p>
                              <p className="text-[10px] text-muted-foreground">figurinhas</p>
                            </div>
                            <Badge variant="outline" className={`text-[9px] shrink-0 ${album.inCollection ? 'bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:border-emerald-900' : 'border-border text-muted-foreground'}`}>
                              {album.inCollection ? 'Na Coleção' : 'Disponível'}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button onClick={() => setActiveSection('suggestions')} className="p-5 rounded-2xl bg-amber-500/10 border border-amber-300/30 dark:border-amber-900/50 hover:bg-amber-500/20 transition-all text-left group">
                    <div className="flex items-center justify-between mb-2">
                      <ClipboardList size={20} className="text-amber-500" />
                      <ChevronRight size={16} className="text-amber-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="font-black text-foreground">Revisar Sugestões</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{totalPending} sugestão(ões) aguardando</p>
                  </button>
                  <button onClick={() => setActiveSection('create')} className="p-5 rounded-2xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-all text-left group">
                    <div className="flex items-center justify-between mb-2">
                      <BookOpen size={20} className="text-primary" />
                      <ChevronRight size={16} className="text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="font-black text-foreground">Criar Álbum Oficial</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Cadastre figurinhas e publique</p>
                  </button>
                </div>
              </motion.div>
            )}

            {/* === SUGGESTIONS === */}
            {activeSection === 'suggestions' && (
              <motion.div key="suggestions" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black font-display uppercase italic text-foreground">
                    {t('admin.tabs.suggestions').replace('{count}', suggestedAlbums.length.toString())}
                  </h2>
                </div>

                {suggestedAlbums.length === 0 ? (
                  <Card className="glass-card bg-card border-border">
                    <CardContent className="py-20 text-center space-y-4">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-border">
                        <Database size={28} />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">{t('admin.noSuggestions')}</h3>
                        <p className="text-muted-foreground text-xs mt-1">Aguarde novas sugestões dos colecionadores.</p>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {suggestedAlbums.map((album) => (
                      <motion.div key={album.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <Card className="glass-card overflow-hidden bg-card border-border">
                          {/* Header strip */}
                          <div className="px-5 py-3 bg-slate-50/80 dark:bg-slate-900/40 border-b border-border flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              <Users size={14} className="text-muted-foreground shrink-0" />
                              <span className="text-xs text-muted-foreground font-bold truncate">
                                Sugestão de <span className="text-foreground">@{album.suggestedBy || 'Colecionador'}</span>
                              </span>
                            </div>
                            <Badge variant="outline" className="text-[9px] shrink-0 bg-amber-500/10 text-amber-600 border-amber-300/30">
                              Pendente
                            </Badge>
                          </div>

                          <div className="p-5 flex flex-col sm:flex-row gap-5">
                            {/* Cover image */}
                            <div className="w-full sm:w-40 h-32 rounded-2xl overflow-hidden shrink-0 border border-border bg-muted">
                              <img src={album.imageUrl} alt={album.name} className="w-full h-full object-cover" />
                            </div>

                            {/* Details */}
                            <div className="flex-1 flex flex-col justify-between gap-4">
                              <div>
                                <h3 className="text-xl font-black font-display uppercase italic text-foreground leading-tight">{album.name}</h3>
                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{album.description}</p>

                                {/* Sections */}
                                {album.sections.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 mt-3">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase self-center">Seções:</span>
                                    {album.sections.map((s, idx) => (
                                      <Badge key={idx} variant="outline" className="text-[9px] border-border text-foreground">
                                        {s.name} ({s.stickerNumbers.length})
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                                <div className="flex items-center gap-4 text-xs">
                                  <span className="text-muted-foreground">
                                    Figurinhas: <span className="font-black text-primary">{album.stickers.length}</span>
                                  </span>
                                  <span className="text-muted-foreground">
                                    Seções: <span className="font-black text-foreground">{album.sections.length}</span>
                                  </span>
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-9 text-xs border-red-200 dark:border-red-900 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 bg-card font-bold rounded-xl gap-1.5"
                                    onClick={() => { rejectAlbum(album.id); showToast('error', `Álbum "${album.name}" rejeitado.`); }}
                                  >
                                    <X size={13} /> {t('admin.reject')}
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-9 text-xs border-yellow-200 dark:border-yellow-900 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-950/20 bg-card font-bold rounded-xl gap-1.5"
                                    onClick={() => { showToast('success', `Solicitação de edição enviada para "${album.name}"`); }}
                                  >
                                    <AlertTriangle size={13} /> {t('admin.requestEdit')}
                                  </Button>
                                  <Button
                                    size="sm"
                                    className="h-9 text-xs bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl gap-1.5 shadow-md"
                                    onClick={() => { approveAlbum(album.id); showToast('success', `Álbum "${album.name}" aprovado e publicado!`); }}
                                  >
                                    <Check size={13} /> {t('admin.approve')}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* === CREATE ALBUM === */}
            {activeSection === 'create' && (
              <motion.div key="create" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                {/* Step indicator */}
                <div className="flex items-center gap-0">
                  {[1, 2, 3].map((step, idx) => (
                    <React.Fragment key={step}>
                      <div className="flex flex-col items-center gap-1">
                        <StepIndicator step={step} current={createStep} />
                        <span className={`text-[10px] font-bold hidden sm:block ${createStep === step ? 'text-primary' : 'text-muted-foreground'}`}>
                          {step === 1 ? 'Dados' : step === 2 ? 'Figurinhas' : 'Publicar'}
                        </span>
                      </div>
                      {idx < 2 && (
                        <div className={`flex-1 h-[2px] mx-2 mb-3 rounded-full transition-colors ${step < createStep ? 'bg-emerald-500' : 'bg-border'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* STEP 1 — Album Info */}
                {createStep === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <Card className="glass-card bg-card border-border">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base text-foreground flex items-center gap-2">
                          <BookOpen size={16} className="text-primary" /> Dados do Álbum
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel>Nome do Álbum *</FieldLabel>
                            <Input
                              value={albumName}
                              onChange={(e) => setAlbumName(e.target.value)}
                              placeholder="Ex: Eurocopa 2026"
                              className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-11 text-foreground rounded-xl"
                            />
                          </div>
                          <div>
                            <FieldLabel>Seções (separadas por vírgula)</FieldLabel>
                            <Input
                              value={albumSections}
                              onChange={(e) => setAlbumSections(e.target.value)}
                              placeholder="Ex: Estrelas, Estádios, Escudos"
                              className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-11 text-foreground rounded-xl"
                            />
                          </div>
                        </div>

                        <div>
                          <FieldLabel>Descrição *</FieldLabel>
                          <Textarea
                            value={albumDesc}
                            onChange={(e) => setAlbumDesc(e.target.value)}
                            placeholder="Descreva o tema e conteúdo do álbum..."
                            className="bg-slate-50/50 dark:bg-slate-900/50 border-border min-h-[80px] text-foreground rounded-xl"
                          />
                        </div>

                        {/* Image Upload */}
                        <div>
                          <FieldLabel>Imagem de Capa</FieldLabel>
                          <div
                            className="border-2 border-dashed border-border rounded-2xl p-6 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            {albumImagePreview ? (
                              <div className="relative">
                                <img src={albumImagePreview} alt="Preview" className="max-h-40 mx-auto rounded-xl object-cover border border-border shadow-md" />
                                <p className="text-[10px] text-muted-foreground mt-2">Clique para trocar</p>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto text-muted-foreground group-hover:text-primary transition-colors border border-border">
                                  <ImagePlus size={20} />
                                </div>
                                <p className="text-xs font-semibold text-muted-foreground">Clique para fazer upload da capa</p>
                                <p className="text-[10px] text-slate-400">JPG, PNG ou WebP até 5MB</p>
                              </div>
                            )}
                            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
                          </div>
                        </div>

                        <div className="flex justify-end pt-2">
                          <Button
                            className="h-11 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl gap-2 shadow-md shadow-primary/20"
                            disabled={!albumName.trim() || !albumDesc.trim()}
                            onClick={() => setCreateStep(2)}
                          >
                            Próximo: Figurinhas <ChevronRight size={16} />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* STEP 2 — Add stickers */}
                {createStep === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Generator */}
                      <Card className="glass-card bg-card border-border">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm text-foreground flex items-center gap-2">
                            <Zap size={15} className="text-primary animate-pulse" />
                            {t('admin.generateStickers')}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form onSubmit={handleGenerate} className="space-y-3">
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <FieldLabel>Prefixo</FieldLabel>
                                <Input value={genPrefix} onChange={(e) => setGenPrefix(e.target.value.toUpperCase())} className="h-10 text-center font-mono font-bold bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border text-sm" />
                              </div>
                              <div>
                                <FieldLabel>Início</FieldLabel>
                                <Input type="number" value={genStart} onChange={(e) => setGenStart(e.target.value)} className="h-10 text-center font-mono bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border" />
                              </div>
                              <div>
                                <FieldLabel>Fim</FieldLabel>
                                <Input type="number" value={genEnd} onChange={(e) => setGenEnd(e.target.value)} className="h-10 text-center font-mono bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border" />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <FieldLabel>Raridade</FieldLabel>
                                <SelectField value={genRarity} onChange={(v) => setGenRarity(v as Rarity)} options={RARITY_OPTIONS} />
                              </div>
                              <div>
                                <FieldLabel>Categoria</FieldLabel>
                                <SelectField value={genCategory} onChange={(v) => setGenCategory(v as Category)} options={CATEGORY_OPTIONS} />
                              </div>
                            </div>
                            <div>
                              <FieldLabel>Preço de Mercado (USD)</FieldLabel>
                              <Input type="number" step="0.01" value={genPrice} onChange={(e) => setGenPrice(e.target.value)} className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border" />
                            </div>
                            <Button type="submit" className="w-full h-10 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl text-xs gap-2">
                              <Sparkles size={14} /> {t('admin.addGenerate')}
                            </Button>
                          </form>
                        </CardContent>
                      </Card>

                      {/* Manual */}
                      <Card className="glass-card bg-card border-border">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm text-foreground flex items-center gap-2">
                            <Plus size={15} className="text-emerald-500" /> Figurinha Individual
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form onSubmit={handleAddManual} className="space-y-3">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <FieldLabel>Código</FieldLabel>
                                <Input value={manualCode} onChange={(e) => setManualCode(e.target.value.toUpperCase())} placeholder="ARG 10" className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border font-mono text-sm" />
                              </div>
                              <div>
                                <FieldLabel>Nome</FieldLabel>
                                <Input value={manualName} onChange={(e) => setManualName(e.target.value)} placeholder="Lionel Messi" className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border text-sm" />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <FieldLabel>Raridade</FieldLabel>
                                <SelectField value={manualRarity} onChange={(v) => setManualRarity(v as Rarity)} options={RARITY_OPTIONS} />
                              </div>
                              <div>
                                <FieldLabel>Categoria</FieldLabel>
                                <SelectField value={manualCategory} onChange={(v) => setManualCategory(v as Category)} options={CATEGORY_OPTIONS} />
                              </div>
                            </div>
                            <div>
                              <FieldLabel>Preço (USD)</FieldLabel>
                              <Input type="number" step="0.01" value={manualPrice} onChange={(e) => setManualPrice(e.target.value)} className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl text-foreground border-border" />
                            </div>
                            <Button type="submit" className="w-full h-10 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs gap-2">
                              <Plus size={14} /> Adicionar Figurinha
                            </Button>
                          </form>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Sticker list preview */}
                    <Card className="glass-card bg-card border-border">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm text-foreground flex items-center gap-2">
                            <ClipboardList size={15} className="text-primary" />
                            Lista de Figurinhas
                            <Badge className="bg-primary/10 text-primary border-primary/20 ml-1">{stickersList.length}</Badge>
                          </CardTitle>
                          {stickersList.length > 0 && (
                            <Button variant="ghost" size="sm" className="h-8 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-600 gap-1" onClick={clearAll}>
                              <Trash2 size={12} /> Limpar tudo
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {stickersList.length === 0 ? (
                          <div className="py-12 text-center text-muted-foreground text-xs">
                            Nenhuma figurinha adicionada. Use o gerador ou cadastro manual acima.
                          </div>
                        ) : (
                          <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                            {stickersList.map((sticker, idx) => (
                              <div key={idx} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-border group hover:border-primary/30 transition-colors">
                                <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 text-[10px] font-black text-muted-foreground flex items-center justify-center shrink-0">
                                  {idx + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-bold text-foreground truncate">{sticker.number} — {sticker.name}</p>
                                  <p className="text-[10px] text-muted-foreground">{sticker.category} • ${sticker.marketPrice.toFixed(2)}</p>
                                </div>
                                <Badge variant="outline" className={`text-[9px] shrink-0 ${rarityBadgeClass(sticker.rarity)}`}>
                                  {RARITY_OPTIONS.find(r => r.value === sticker.rarity)?.label}
                                </Badge>
                                <button
                                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-600 p-1"
                                  onClick={() => removeSticker(sticker.number)}
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <div className="flex gap-3 justify-between">
                      <Button variant="outline" className="h-11 px-6 border-border text-foreground rounded-xl" onClick={() => setCreateStep(1)}>
                        ← Voltar
                      </Button>
                      <Button
                        className="h-11 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl gap-2 shadow-md shadow-primary/20"
                        disabled={stickersList.length === 0}
                        onClick={() => setCreateStep(3)}
                      >
                        Próximo: Revisar <ChevronRight size={16} />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 — Review & Publish */}
                {createStep === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <Card className="glass-card bg-card border-border overflow-hidden">
                      <div className="px-5 py-3 bg-emerald-500/5 border-b border-emerald-500/20 flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                        <Check size={14} />
                        <span className="text-xs font-bold">Revisão Final — confira os dados antes de publicar</span>
                      </div>
                      <CardContent className="p-5 space-y-5">
                        {/* Album info */}
                        <div className="flex flex-col sm:flex-row gap-4">
                          {albumImagePreview && (
                            <img src={albumImagePreview} alt="Capa" className="w-full sm:w-32 h-24 object-cover rounded-2xl border border-border shrink-0" />
                          )}
                          <div className="space-y-1">
                            <h3 className="text-xl font-black font-display uppercase italic text-foreground">{albumName}</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">{albumDesc}</p>
                            {albumSections && (
                              <div className="flex flex-wrap gap-1 pt-1">
                                {albumSections.split(',').filter(s => s.trim()).map((s, i) => (
                                  <Badge key={i} variant="outline" className="text-[9px] border-border text-foreground">{s.trim()}</Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { label: 'Figurinhas', value: stickersList.length },
                            { label: 'Seções', value: albumSections.split(',').filter(s => s.trim()).length || 1 },
                            { label: 'Lendárias', value: stickersList.filter(s => s.rarity === 'Legendary').length },
                          ].map(({ label, value }) => (
                            <div key={label} className="text-center p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-border">
                              <p className="text-2xl font-black text-primary">{value}</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</p>
                            </div>
                          ))}
                        </div>

                        {/* First few stickers preview */}
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Prévia das Figurinhas</p>
                          <div className="space-y-1">
                            {stickersList.slice(0, 5).map((s, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-border">
                                <span className="font-mono font-bold text-foreground w-16 shrink-0">{s.number}</span>
                                <span className="text-muted-foreground truncate">{s.name}</span>
                                <Badge variant="outline" className={`ml-auto text-[9px] shrink-0 ${rarityBadgeClass(s.rarity)}`}>
                                  {RARITY_OPTIONS.find(r => r.value === s.rarity)?.label}
                                </Badge>
                              </div>
                            ))}
                            {stickersList.length > 5 && (
                              <p className="text-[10px] text-muted-foreground text-center pt-1">+{stickersList.length - 5} figurinhas adicionais...</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-3 justify-between">
                      <Button variant="outline" className="h-11 px-6 border-border text-foreground rounded-xl" onClick={() => setCreateStep(2)}>
                        ← Voltar
                      </Button>
                      <Button
                        className="h-12 px-10 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl gap-2 shadow-lg shadow-emerald-500/20 uppercase tracking-wide"
                        onClick={handlePublish}
                      >
                        <Sparkles size={18} /> {t('admin.createDirect')}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminPanel;
