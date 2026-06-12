import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, CheckCircle2, ArrowLeft, Info, HelpCircle, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Rarity, Category } from '../types';

const SuggestAlbum = () => {
  const { suggestAlbum, t } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFileName, setImageFileName] = useState('');
  const [sections, setSections] = useState('');
  const [stickersText, setStickersText] = useState('');

  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !description.trim()) {
      setErrorMsg(t('suggest.errorRequired'));
      return;
    }

    if (!imageUrl) {
      setErrorMsg(t('suggest.errorImage'));
      return;
    }

    const parsedSections = sections
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0)
      .map(name => ({
        name,
        stickerNumbers: [] as string[]
      }));

    if (parsedSections.length === 0) {
      parsedSections.push({ name: t('suggest.defaultSection'), stickerNumbers: [] });
    }

    const stickerList: { name: string, number: string, rarity: Rarity, category: Category, marketPrice: number }[] = [];
    const lines = stickersText.split('\n');

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const parts = line.split(',');
      if (parts.length < 2) {
        setErrorMsg(t('suggest.errorLineFormat', { line: i + 1 }));
        return;
      }

      const code = parts[0].trim();
      const sName = parts[1].trim();
      
      let rarity: Rarity = 'Common';
      const rarityRaw = parts[2]?.trim().toLowerCase() || 'common';
      if (rarityRaw.includes('lend') || rarityRaw.includes('legen')) rarity = 'Legendary';
      else if (rarityRaw.includes('rar')) rarity = 'Rare';

      const priceVal = parseFloat(parts[3]?.trim()) || 1.5;

      let category: Category = 'Player';
      const catRaw = parts[4]?.trim().toLowerCase() || 'player';
      if (catRaw.includes('est') || catRaw.includes('stad')) category = 'Stadium';
      else if (catRaw.includes('esc') || catRaw.includes('logo')) category = 'Logo';
      else if (catRaw.includes('espe') || catRaw.includes('spec')) category = 'Special';

      stickerList.push({
        number: code,
        name: sName,
        rarity,
        category,
        marketPrice: priceVal
      });
    }

    if (stickerList.length === 0) {
      setErrorMsg(t('suggest.errorNoStickers'));
      return;
    }

    stickerList.forEach((sticker, idx) => {
      const sectionIndex = idx % parsedSections.length;
      parsedSections[sectionIndex].stickerNumbers.push(sticker.number);
    });

    suggestAlbum({
      name,
      description,
      imageUrl,
      sections: parsedSections,
      totalPossible: stickerList.length
    }, stickerList);

    setIsSuccess(true);
  };

  const loadExample = () => {
    setSections('Seleção Brasileira, Estádios, Especiais');
    setStickersText(
      `BRA 10, Neymar Jr, Lendária, 180, Jogador\n` +
      `BRA 09, Richarlison, Rara, 15, Jogador\n` +
      `STAD 02, Maracanã, Rara, 50, Estádio\n` +
      `LOGO 02, CBF Logo, Comum, 5, Escudo\n` +
      `SPEC 01, Pelé Holográfico, Lendária, 500, Especial`
    );
  };

  if (isSuccess) {
    return (
      <div className="p-6 lg:p-10 max-w-xl mx-auto text-center space-y-6 pt-20">
        <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/25">
          <CheckCircle2 size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold font-display uppercase italic text-foreground">{t('suggest.success')}</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('suggest.successSub')}
          </p>
        </div>
        <div className="flex gap-3 justify-center pt-4">
          <Button variant="outline" className="border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl h-11 px-6" onClick={() => navigate('/explore-albums')}>
            {t('suggest.backExplore')}
          </Button>
          <Button className="bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl h-11 px-6 shadow-md" onClick={() => navigate('/admin-panel')}>
            {t('suggest.goAdmin')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 max-w-3xl mx-auto space-y-8"
    >
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label={t('common.back')} className="text-foreground rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-display flex items-center gap-3 text-foreground">
             <PlusCircle className="text-primary" size={32} />
             {t('suggest.title')}
          </h1>
          <p className="text-muted-foreground mt-1">{t('suggest.subtitle')}</p>
        </div>
      </div>

      <Card className="glass-card bg-card border-border shadow-xl rounded-2xl overflow-hidden">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMsg && (
              <div className="p-4 bg-red-500/15 border border-red-500/25 text-red-500 rounded-xl text-xs font-semibold flex items-center gap-2">
                <Info size={16} /> {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-muted-foreground tracking-wider block">
                  {t('suggest.albumName')} *
                </label>
                <Input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-12 text-foreground rounded-xl"
                  placeholder={t('suggest.albumNamePlaceholder')}
                  name="album-name"
                  autoComplete="off"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-muted-foreground tracking-wider block">
                  {t('suggest.coverUpload')} *
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange}
                      className="hidden" 
                      id="suggest-cover-upload"
                      required={!imageUrl}
                    />
                    <label 
                      htmlFor="suggest-cover-upload" 
                      className="flex items-center justify-center gap-2 border border-dashed border-border hover:border-primary/50 bg-slate-50/50 dark:bg-slate-900/50 rounded-xl px-4 py-3 cursor-pointer text-xs font-bold text-muted-foreground hover:text-foreground transition-all h-12"
                    >
                      <Upload size={16} className="text-primary" />
                      <span className="truncate">{imageFileName ? imageFileName : t('suggest.selectImage')}</span>
                    </label>
                  </div>
                  {imageUrl && (
                    <div className="w-12 h-12 rounded-lg border border-border overflow-hidden shrink-0">
                      <img src={imageUrl} className="w-full h-full object-cover" alt={t('suggest.coverPreview')} />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-muted-foreground tracking-wider block">
                {t('suggest.description')} *
              </label>
              <Textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-slate-50/50 dark:bg-slate-900/50 border-border min-h-[80px] text-foreground rounded-xl p-3"
                placeholder={t('suggest.descriptionPlaceholder')}
                name="album-description"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase text-muted-foreground tracking-wider block">
                  {t('suggest.sectionsLabel')}
                </label>
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="h-auto text-[10px] text-primary hover:bg-transparent font-black uppercase px-0 py-0"
                  onClick={loadExample}
                >
                  {t('suggest.loadExample')}
                </Button>
              </div>
              <Input 
                value={sections}
                onChange={(e) => setSections(e.target.value)}
                className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-12 text-foreground rounded-xl"
                placeholder={t('suggest.sectionsPlaceholder')}
                name="album-sections"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-muted-foreground tracking-wider block">
                {t('suggest.stickersLabel')} *
              </label>
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed mb-1 border border-border flex items-start gap-2">
                <HelpCircle size={14} className="shrink-0 text-primary mt-0.5" />
                <div>
                  {t('suggest.stickersHelp')}
                  <br />
                  <b>{t('suggest.formatLabel')}:</b> <code>{t('suggest.formatExample')}</code>
                  <br />
                  <b>{t('suggest.exampleLabel')}:</b> <code>{t('suggest.exampleLine')}</code>
                </div>
              </div>
              <Textarea 
                value={stickersText}
                onChange={(e) => setStickersText(e.target.value)}
                className="bg-slate-50/50 dark:bg-slate-900/50 border-border min-h-[200px] text-foreground rounded-xl p-4 font-mono text-xs leading-relaxed"
                placeholder={t('suggest.stickersPlaceholder')}
                name="album-stickers"
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button 
                type="button" 
                variant="outline" 
                className="h-12 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 font-bold px-6 rounded-xl"
                onClick={() => navigate(-1)}
              >
                {t('common.cancel')}
              </Button>
              <Button 
                type="submit" 
                className="h-12 bg-primary hover:bg-primary/95 text-primary-foreground font-black uppercase italic px-10 rounded-xl shadow-lg shadow-primary/10"
              >
                {t('suggest.submit')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SuggestAlbum;
