import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {BookOpen, Scale, ExternalLink, ShieldAlert} from 'lucide-react';

export const Scene11ArticlesLegal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});

  const articles = [
    'Mengenal Article dan susunan isinya',
    'Mengenal mode AI',
    'Kenapa bentuknya terminal?',
    'Kenapa VeckHub bisa gratis?',
    'Alasan VeckHub gak minta login',
    'Tips untuk kamu yang gak paham dunia IT',
  ];

  const legal = [
    {num: '1', title: 'Konten', desc: 'Tanpa server penyimpanan; koneksi pihak ketiga tunduk pada kebijakan penyedia.'},
    {num: '2', title: 'Hukum Indonesia', desc: 'Tools yang melanggar hak cipta atau penipuan dapat dihapus tanpa pemberitahuan.'},
    {num: '3', title: 'Kontrol Data', desc: 'Kredensial disimpan lokal di browser; keamanan akun sepenuhnya di tanganmu.'},
    {num: '4', title: 'Perjanjian', desc: 'Dilarang digunakan untuk spam, scam, phishing, maupun penipuan lainnya.'},
  ];

  return (
    <AbsoluteFill style={{padding: '108px 84px 148px 84px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30}}>
      <div style={{opacity: hS, transform: `translateY(${interpolate(hS, [0, 1], [18, 0])}px)`}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.sky, letterSpacing: 1.5, marginBottom: 6}}>
          DOKUMENTASI &amp; LEGAL
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 54, fontWeight: 800, color: COLORS.text}}>
          6 <span style={{color: COLORS.green}}>Article</span> Resmi &amp; Disclaimer Transparan
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34}}>
        {/* Articles Column */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONTS.mono, fontSize: 17, color: COLORS.green, fontWeight: 700, marginBottom: 4}}>
            <BookOpen size={20} /> veckhub.cc/article
          </div>
          {articles.map((title, i) => {
            const s = spring({frame: frame - (16 + i * 10), fps});
            return (
              <div
                key={title}
                style={{
                  padding: '14px 20px',
                  borderRadius: 14,
                  background: 'rgba(11,19,41,0.86)',
                  border: '1px solid rgba(74,222,128,0.32)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [-20, 0])}px)`,
                }}
              >
                <span style={{fontFamily: FONTS.mono, fontSize: 17, fontWeight: 600, color: COLORS.green}}>
                  {title}
                </span>
                <ExternalLink size={16} color={COLORS.green} />
              </div>
            );
          })}
        </div>

        {/* Legal / Disclaimer Column */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONTS.mono, fontSize: 17, color: COLORS.amber, fontWeight: 700, marginBottom: 4}}>
            <Scale size={20} /> 4 POIN DISCLAIMER
          </div>
          {legal.map((l, i) => {
            const s = spring({frame: frame - (28 + i * 14), fps});
            return (
              <div
                key={l.num}
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  background: 'rgba(251,191,36,0.06)',
                  border: '1px solid rgba(251,191,36,0.3)',
                  display: 'flex',
                  gap: 14,
                  alignItems: 'flex-start',
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [20, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    background: 'rgba(251,191,36,0.18)',
                    color: COLORS.amber,
                    fontFamily: FONTS.mono,
                    fontWeight: 800,
                    fontSize: 15,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {l.num}
                </div>
                <div>
                  <div style={{fontFamily: FONTS.sans, fontSize: 19, fontWeight: 700, color: COLORS.text}}>
                    {l.title}
                  </div>
                  <div style={{fontFamily: FONTS.sans, fontSize: 15, color: COLORS.textBody, lineHeight: 1.4, marginTop: 2}}>
                    {l.desc}
                  </div>
                </div>
              </div>
            );
          })}
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 14, color: COLORS.rose, marginTop: 4}}>
            <ShieldAlert size={16} /> Gunakan VeckHub secara bijak &amp; bertanggung jawab
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
