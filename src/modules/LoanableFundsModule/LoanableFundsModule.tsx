import React, { useState, useMemo } from 'react'
import { RotateCcw, Globe, ShieldAlert, ArrowLeftRight, Calculator, Scale } from 'lucide-react'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import {
  ChartBounds,
  clipLineToBox,
  createCoordMapper,
  formatSk,
} from '../../components/charts/chartUtils'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'

type TabId = 'loanable' | 'real-fx' | 'marshall-lerner'

const LF_BOUNDS: ChartBounds = {
  width: 560,
  height: 390,
  padLeft: 62,
  padRight: 28,
  padTop: 26,
  padBottom: 52,
  minX: 0,
  maxX: 1000,
  minY: 0,
  maxY: 12,
}

const NX_BOUNDS: ChartBounds = {
  width: 560,
  height: 340,
  padLeft: 62,
  padRight: 28,
  padTop: 26,
  padBottom: 52,
  minX: -300,
  maxX: 300,
  minY: 0.5,
  maxY: 1.9,
}

export const LoanableFundsModule: React.FC = () => {
  const [tab, setTab] = useState<TabId>('loanable')

  // Part 1: Loanable Funds + Open Economy + Risk Premium + NX link
  const [isOpen, setIsOpen] = useState<boolean>(true)
  const [budgetBalance, setBudgetBalance] = useState<number>(0) // -250 (deficit) to +200 (surplus)
  const [privateSavingShift, setPrivateSavingShift] = useState<number>(0) // -150 to +150
  const [investmentShift, setInvestmentShift] = useState<number>(0) // -200 to +200
  const [worldRate, setWorldRate] = useState<number>(4.0) // r_W in %
  const [riskPremium, setRiskPremium] = useState<number>(0) // psi in %

  // Curves:
  // S0: Q_S = 350 + 50 * r   => r = (Q - 350)/50 = -7 + 0.02 * Q
  // I0: Q_I = 750 - 50 * r   => r = (750 - Q)/50 = 15 - 0.02 * Q
  // Baseline closed equilibrium: 350 + 50r = 750 - 50r => 100r = 400 => r_D0 = 4.0%, Q0 = 550 mld.
  const sShift = budgetBalance + privateSavingShift
  const iShift = investmentShift

  // Domestic closed-economy equilibrium (r_D1, Q_D1)
  const rD = (400 + iShift - sShift) / 100
  const qD = 350 + sShift + 50 * rD

  const effectiveWorldRate = worldRate + riskPremium
  const sAtWorld = Math.max(0, 350 + sShift + 50 * effectiveWorldRate)
  const iAtWorld = Math.max(0, 750 + iShift - 50 * effectiveWorldRate)
  // Net capital outflow (NCO = S - I) at effectiveWorldRate: >0 => capital exporter, <0 => capital importer
  const netCapitalExport = sAtWorld - iAtWorld

  // Real exchange rate & NX linkage (external equilibrium: NX(ER) = S - I)
  // NX(ER) = (ER - 1.1) * 500  => ER = 1.1 + NX / 500
  const erEq = 1.1 + netCapitalExport / 500

  const lfMap = createCoordMapper(LF_BOUNDS)
  const nxMap = createCoordMapper(NX_BOUNDS)

  // S: r = 0.02*Q - (350 + sShift)/50
  // I: r = -0.02*Q + (750 + iShift)/50
  const s0Seg = clipLineToBox(0.02, -7, LF_BOUNDS.minX, LF_BOUNDS.maxX, LF_BOUNDS.minY, LF_BOUNDS.maxY)
  const i0Seg = clipLineToBox(-0.02, 15, LF_BOUNDS.minX, LF_BOUNDS.maxX, LF_BOUNDS.minY, LF_BOUNDS.maxY)
  const s1Seg = clipLineToBox(0.02, -(350 + sShift) / 50, LF_BOUNDS.minX, LF_BOUNDS.maxX, LF_BOUNDS.minY, LF_BOUNDS.maxY)
  const i1Seg = clipLineToBox(-0.02, (750 + iShift) / 50, LF_BOUNDS.minX, LF_BOUNDS.maxX, LF_BOUNDS.minY, LF_BOUNDS.maxY)
  const nxSeg = clipLineToBox(1 / 500, 1.1, NX_BOUNDS.minX, NX_BOUNDS.maxX, NX_BOUNDS.minY, NX_BOUNDS.maxY)

  const capitalStatus = useMemo(() => {
    if (!isOpen) {
      return {
        label: 'Uzavretá ekonomika',
        tone: 'neutral' as const,
        desc: `Platí S = I = ${formatSk(qD, 0)} mld. pri domácej úrokovej miere r_D = ${formatSk(rD, 2)} %.`,
      }
    }
    if (Math.abs(netCapitalExport) < 5) {
      return {
        label: 'Vyrovnaný kapitálový tok',
        tone: 'positive' as const,
        desc: 'r_D ≈ r_W + ψ → nulový čistý vývoz/dovoz kapitálu, NX ≈ 0.',
      }
    }
    if (netCapitalExport < 0) {
      return {
        label: 'Čistý dovozca kapitálu',
        tone: 'warning' as const,
        desc: `r_D (${formatSk(rD, 1)} %) > r_W + ψ (${formatSk(effectiveWorldRate, 1)} %) → príliv kapitálu ${formatSk(Math.abs(netCapitalExport), 0)} mld., apreciácia meny a pokles NX.`,
      }
    }
    return {
      label: 'Čistý vývozca kapitálu',
      tone: 'indigo' as const,
      desc: `r_D (${formatSk(rD, 1)} %) < r_W + ψ (${formatSk(effectiveWorldRate, 1)} %) → odliv kapitálu ${formatSk(netCapitalExport, 0)} mld., depreciácia meny a rast NX.`,
    }
  }, [isOpen, netCapitalExport, qD, rD, effectiveWorldRate])

  // Part 2: Real Exchange Rate & PPP calculator (exact convention from Lecture 2 & Exercise 3!)
  // ER = E * (P_f / P_d) = E / priceRatio (where priceRatio = P_d / P_f)
  const [nomRateE, setNomRateE] = useState<number>(26.8)
  const [priceRatio, setPriceRatio] = useState<number>(25.0) // P_d / P_f
  const erCalc = nomRateE / priceRatio
  const ePpp = priceRatio // when ER = 1 => E = P_d / P_f
  const pppStatus =
    erCalc > 1.005
      ? { label: 'Podhodnotená (CZK lacná)', tone: 'positive' as const, desc: 'ER > 1 → domáci tovar je reálne lacnejší, podporuje export.' }
      : erCalc < 0.995
      ? { label: 'Nadhodnotená (CZK drahá)', tone: 'warning' as const, desc: 'ER < 1 → domáci tovar je reálne drahší, podporuje import.' }
      : { label: 'V parite kúpnej sily (PPP)', tone: 'indigo' as const, desc: 'ER = 1 → za rovnakú sumu kúpiš doma aj v zahraničí rovnaký kôš.' }

  // Part 3: Marshall-Lerner condition (e_X + e_M > 1)
  const [elX, setElX] = useState<number>(0.7)
  const [elM, setElM] = useState<number>(0.3)
  const mlSum = Number((elX + elM).toFixed(2))
  const mlResult =
    mlSum > 1
      ? {
          label: 'Podmienka SPLNENÁ (ε_X + ε_M > 1)',
          tone: 'positive' as const,
          text: 'Depreciácia domácej meny ZVÝŠI čistý export (NX rastie) — objemový efekt preváži nad cenovým efektom (zdražením dovozu).',
        }
      : Math.abs(mlSum - 1) < 0.001
      ? {
          label: 'Hraničný prípad (ε_X + ε_M = 1)',
          tone: 'warning' as const,
          text: 'POZOR NA CHYTÁK ZO SKÚŠKY (otázka 12)! Súčet elasticít je presne 1, nie > 1 → depreciácia čistý vývoz NEZVÝŠI (zostáva nezmenený)!',
        }
      : {
          label: 'Podmienka NESPLNENÁ (ε_X + ε_M < 1)',
          tone: 'negative' as const,
          text: 'Dopyt po vývoze a dovoze je neelastický → depreciácia domácej meny čistý export ZHORŠÍ (krátkodobý efekt J-krivky)!',
        }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
              Makro 2 · Prednáška 1 & 2
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Trh zapožičateľných fondov, Reálny kurz & PPP
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Rovnováha úspor a investícií v uzavretej a otvorenej ekonomike, riziková prémia ψ, reálny kurz ER a Marshall-Lernerova podmienka.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setTab('loanable')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'loanable' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Globe className="w-4 h-4" />
          1. Trh zapožičateľných fondov & NX
        </button>
        <button
          type="button"
          onClick={() => setTab('real-fx')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'real-fx' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4" />
          2. Reálny kurz (ER) & Parita kúpnej sily (PPP)
        </button>
        <button
          type="button"
          onClick={() => setTab('marshall-lerner')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'marshall-lerner' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Scale className="w-4 h-4" />
          3. Marshall-Lernerova podmienka
        </button>
      </div>

      {/* TAB 1: LOANABLE FUNDS + NX */}
      {tab === 'loanable' && (
        <div className="space-y-4">
          {/* Quick Exam Scenarios */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setIsOpen(true)
                setBudgetBalance(-150)
                setPrivateSavingShift(0)
                setInvestmentShift(0)
                setWorldRate(4.0)
                setRiskPremium(0)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100"
            >
              Skúška #17: Deficit rozpočtu krytý dlhopismi zo zahraničia
            </button>
            <button
              type="button"
              onClick={() => {
                setIsOpen(true)
                setBudgetBalance(150)
                setPrivateSavingShift(0)
                setInvestmentShift(0)
                setWorldRate(4.0)
                setRiskPremium(0)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Prebytok rozpočtu (čistý vývozca kapitálu)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsOpen(true)
                setBudgetBalance(-150)
                setPrivateSavingShift(0)
                setInvestmentShift(100)
                setWorldRate(3.0)
                setRiskPremium(3.5)
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Cvičenie 1.7: Riziková krajina (rating B−, prémia ψ)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsOpen(true)
                setBudgetBalance(0)
                setPrivateSavingShift(0)
                setInvestmentShift(0)
                setWorldRate(4.0)
                setRiskPremium(0)
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard
              label="Domáca rovnovážna r_D"
              value={`${formatSk(rD, 2)} %`}
              subtext={`Bez zahraničia: S = I = ${formatSk(qD, 0)} mld.`}
            />
            <KpiCard
              label="Svetová sadzba (r_W + ψ)"
              value={`${formatSk(effectiveWorldRate, 2)} %`}
              delta={riskPremium > 0 ? `ψ = +${formatSk(riskPremium, 1)} %` : 'Bez rizika'}
              tone={riskPremium > 0 ? 'warning' : 'indigo'}
              subtext={`r_W = ${formatSk(worldRate, 1)} %`}
            />
            <KpiCard
              label="Čistý vývoz kapitálu (S − I)"
              value={isOpen ? `${netCapitalExport >= 0 ? '+' : ''}${formatSk(netCapitalExport, 0)} mld.` : '0 (uzavretá)'}
              tone={!isOpen ? 'neutral' : netCapitalExport > 5 ? 'indigo' : netCapitalExport < -5 ? 'warning' : 'positive'}
              subtext={isOpen ? `S = ${formatSk(sAtWorld, 0)} | I = ${formatSk(iAtWorld, 0)}` : 'Kapitál neprúdi'}
            />
            <KpiCard
              label="Reálny kurz (ER) & Stav"
              value={isOpen ? `ER = ${formatSk(erEq, 2)}` : 'Uzavretá'}
              tone={capitalStatus.tone}
              subtext={capitalStatus.label}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 space-y-4">
              {/* Chart 1: Loanable funds */}
              <BaseSvgChart
                bounds={LF_BOUNDS}
                xLabel="Objem zapožičateľných fondov (S, I v mld.)"
                yLabel="Reálna úroková miera (r v %)"
                xTicks={[0, 200, 400, 600, 800, 1000]}
                yTicks={[0, 2, 4, 6, 8, 10, 12]}
                formatYTick={(v) => `${v}%`}
                title="Trh zapožičateľných fondov (S a I)"
                subtitle="S = národné úspory (súkromné + verejné), I = dopyt po investíciách."
                legend={[
                  { label: 'I (investície)', color: '#2563eb' },
                  { label: 'S (národné úspory)', color: '#059669' },
                  { label: 'r_W + ψ (svetová)', color: '#7c3aed', dashed: true },
                ]}
              >
                {/* Ghost S0 & I0 */}
                {s0Seg && <line x1={lfMap.toX(s0Seg.x1)} y1={lfMap.toY(s0Seg.y1)} x2={lfMap.toX(s0Seg.x2)} y2={lfMap.toY(s0Seg.y2)} stroke="#6ee7b7" strokeWidth="2" strokeDasharray="5 5" />}
                {i0Seg && <line x1={lfMap.toX(i0Seg.x1)} y1={lfMap.toY(i0Seg.y1)} x2={lfMap.toX(i0Seg.x2)} y2={lfMap.toY(i0Seg.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}

                {/* Open economy capital flow highlight */}
                {isOpen && Math.abs(netCapitalExport) > 5 && (
                  <>
                    <rect
                      x={lfMap.toX(Math.min(sAtWorld, iAtWorld))}
                      y={lfMap.toY(effectiveWorldRate)}
                      width={Math.abs(lfMap.toX(sAtWorld) - lfMap.toX(iAtWorld))}
                      height={LF_BOUNDS.height - LF_BOUNDS.padBottom - lfMap.toY(effectiveWorldRate)}
                      fill={netCapitalExport < 0 ? 'rgba(245, 158, 11, 0.14)' : 'rgba(79, 70, 229, 0.12)'}
                    />
                    <line
                      x1={lfMap.toX(Math.min(sAtWorld, iAtWorld))}
                      y1={lfMap.toY(effectiveWorldRate) - 9}
                      x2={lfMap.toX(Math.max(sAtWorld, iAtWorld))}
                      y2={lfMap.toY(effectiveWorldRate) - 9}
                      stroke={netCapitalExport < 0 ? '#d97706' : '#4f46e5'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={(lfMap.toX(sAtWorld) + lfMap.toX(iAtWorld)) / 2}
                      y={lfMap.toY(effectiveWorldRate) - 15}
                      textAnchor="middle"
                      className={`${netCapitalExport < 0 ? 'fill-amber-800' : 'fill-indigo-800'} text-[11px] font-extrabold`}
                    >
                      {netCapitalExport < 0
                        ? `Dovoz kapitálu (${formatSk(Math.abs(netCapitalExport), 0)})`
                        : `Vývoz kapitálu (${formatSk(netCapitalExport, 0)})`}
                    </text>
                  </>
                )}

                {/* Current S and I */}
                {s1Seg && (
                  <>
                    <line x1={lfMap.toX(s1Seg.x1)} y1={lfMap.toY(s1Seg.y1)} x2={lfMap.toX(s1Seg.x2)} y2={lfMap.toY(s1Seg.y2)} stroke="#059669" strokeWidth="3" />
                    <text x={lfMap.toX(s1Seg.x2) - 22} y={Math.max(lfMap.toY(s1Seg.y2) + 16, LF_BOUNDS.padTop + 18)} className="fill-emerald-700 text-[12px] font-bold">
                      S₁
                    </text>
                  </>
                )}
                {i1Seg && (
                  <>
                    <line x1={lfMap.toX(i1Seg.x1)} y1={lfMap.toY(i1Seg.y1)} x2={lfMap.toX(i1Seg.x2)} y2={lfMap.toY(i1Seg.y2)} stroke="#2563eb" strokeWidth="3" />
                    <text x={lfMap.toX(i1Seg.x2) - 22} y={lfMap.toY(i1Seg.y2) - 8} className="fill-blue-700 text-[12px] font-bold">
                      I₁
                    </text>
                  </>
                )}

                {/* World interest rate line */}
                {isOpen && (
                  <>
                    {riskPremium > 0 && (
                      <line
                        x1={LF_BOUNDS.padLeft}
                        y1={lfMap.toY(worldRate)}
                        x2={LF_BOUNDS.width - LF_BOUNDS.padRight}
                        y2={lfMap.toY(worldRate)}
                        stroke="#cbd5e1"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                    )}
                    <line
                      x1={LF_BOUNDS.padLeft}
                      y1={lfMap.toY(lfMap.clampY(effectiveWorldRate))}
                      x2={LF_BOUNDS.width - LF_BOUNDS.padRight}
                      y2={lfMap.toY(lfMap.clampY(effectiveWorldRate))}
                      stroke="#7c3aed"
                      strokeWidth="2.5"
                      strokeDasharray="7 4"
                    />
                    <text
                      x={LF_BOUNDS.padLeft + 8}
                      y={lfMap.toY(lfMap.clampY(effectiveWorldRate)) - 6}
                      className="fill-violet-700 text-[11px] font-bold"
                    >
                      {riskPremium > 0 ? `r_W + ψ = ${formatSk(effectiveWorldRate, 1)}%` : `r_W = ${formatSk(worldRate, 1)}%`}
                    </text>
                  </>
                )}

                {/* Domestic equilibrium point */}
                <circle cx={lfMap.toX(lfMap.clampX(qD))} cy={lfMap.toY(lfMap.clampY(rD))} r="6" fill="#0f172a" stroke="#fff" strokeWidth="2" />
                <text x={lfMap.toX(lfMap.clampX(qD)) + 8} y={lfMap.toY(lfMap.clampY(rD)) + 4} className="fill-slate-800 text-[11px] font-bold">
                  r_D ({formatSk(rD, 1)}%)
                </text>
              </BaseSvgChart>

              {/* Chart 2: Linked Net Exports function NX(ER) */}
              {isOpen && (
                <BaseSvgChart
                  bounds={NX_BOUNDS}
                  xLabel="Čistý vývoz tovarov a služieb (NX = S − I v mld.)"
                  yLabel="Reálny kurz (ER)"
                  xTicks={[-300, -200, -100, 0, 100, 200, 300]}
                  yTicks={[0.6, 0.9, 1.1, 1.4, 1.7]}
                  formatYTick={(v) => formatSk(v, 1)}
                  title="Prepojenie na funkciu čistého vývozu NX(ER)"
                  subtitle="Vo vonkajšej rovnováhe platí NX(ER) = S − I. Vyššie ER = reálna depreciácia = vyšší čistý vývoz."
                  legend={[
                    { label: 'NX(ER)', color: '#2563eb' },
                    { label: 'S − I (kapitálová medzera)', color: '#059669', dashed: true },
                  ]}
                >
                  {/* Zero NX vertical reference */}
                  <line
                    x1={nxMap.toX(0)}
                    y1={NX_BOUNDS.padTop}
                    x2={nxMap.toX(0)}
                    y2={NX_BOUNDS.height - NX_BOUNDS.padBottom}
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                  />
                  {/* NX(ER) curve */}
                  {nxSeg && (
                    <line
                      x1={nxMap.toX(nxSeg.x1)}
                      y1={nxMap.toY(nxSeg.y1)}
                      x2={nxMap.toX(nxSeg.x2)}
                      y2={nxMap.toY(nxSeg.y2)}
                      stroke="#2563eb"
                      strokeWidth="3"
                    />
                  )}
                  {/* Vertical S - I line */}
                  <line
                    x1={nxMap.toX(nxMap.clampX(netCapitalExport))}
                    y1={NX_BOUNDS.padTop}
                    x2={nxMap.toX(nxMap.clampX(netCapitalExport))}
                    y2={NX_BOUNDS.height - NX_BOUNDS.padBottom}
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  {/* Equilibrium point */}
                  <circle
                    cx={nxMap.toX(nxMap.clampX(netCapitalExport))}
                    cy={nxMap.toY(nxMap.clampY(erEq))}
                    r="6.5"
                    fill="#4f46e5"
                    stroke="#fff"
                    strokeWidth="2.5"
                  />
                  <text
                    x={nxMap.toX(nxMap.clampX(netCapitalExport)) + 9}
                    y={nxMap.toY(nxMap.clampY(erEq)) - 8}
                    className="fill-indigo-900 text-[11px] font-extrabold"
                  >
                    ER = {formatSk(erEq, 2)} (NX = {formatSk(netCapitalExport, 0)})
                  </text>
                </BaseSvgChart>
              )}
            </div>

            {/* Controls */}
            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Nastavenie ekonomiky
                  </h3>
                  <div className="inline-flex p-0.5 bg-slate-100 rounded-lg text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className={`px-2.5 py-1 rounded-md ${!isOpen ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'}`}
                    >
                      Uzavretá
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(true)}
                      className={`px-2.5 py-1 rounded-md ${isOpen ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'}`}
                    >
                      Otvorená
                    </button>
                  </div>
                </div>

                <SliderControl
                  label="Saldo štátneho rozpočtu (verejné úspory T − G)"
                  symbol="S_pub"
                  value={budgetBalance}
                  min={-250}
                  max={200}
                  step={10}
                  unit=" mld."
                  accentColor={budgetBalance < 0 ? 'rose' : 'emerald'}
                  hint="Deficit rozpočtu = záporné verejné úspory → krivka S sa posúva doľava!"
                  onChange={setBudgetBalance}
                />
                <SliderControl
                  label="Zmena súkromných úspor (sklon k úsporám)"
                  symbol="S_priv"
                  value={privateSavingShift}
                  min={-150}
                  max={150}
                  step={10}
                  unit=" mld."
                  accentColor="emerald"
                  onChange={setPrivateSavingShift}
                />
                <SliderControl
                  label="Dopyt po investíciách (inovácie, pobídky)"
                  symbol="I"
                  value={investmentShift}
                  min={-200}
                  max={200}
                  step={10}
                  unit=" mld."
                  accentColor="blue"
                  onChange={setInvestmentShift}
                />

                {isOpen && (
                  <>
                    <hr className="border-slate-100" />
                    <SliderControl
                      label="Svetová reálna úroková miera"
                      symbol="r_W"
                      value={worldRate}
                      min={1}
                      max={8}
                      step={0.5}
                      unit=" %"
                      accentColor="violet"
                      onChange={setWorldRate}
                    />
                    <SliderControl
                      label="Riziková prémia štátu (rating krajiny)"
                      symbol="ψ"
                      value={riskPremium}
                      min={0}
                      max={6}
                      step={0.5}
                      unit=" p.b."
                      accentColor="amber"
                      hint="Rizikový štát musí zaplatiť r_W + ψ, inak zahraničný kapitál nepríde."
                      onChange={setRiskPremium}
                    />
                  </>
                )}
              </div>

              <ExplainerBox title={capitalStatus.label} variant={netCapitalExport < 0 ? 'warning' : 'info'}>
                <p>{capitalStatus.desc}</p>
                {budgetBalance < 0 && isOpen && (
                  <p className="text-xs font-semibold text-amber-900 pt-1">
                    Skúškový princíp (úkol #17): Deficit rozpočtu zníži národné úspory S (posun vľavo) → domáca r_D stúpne nad r_W → príliv zahraničného kapitálu (nákup dlhopisov) → reálna apreciácia domácej meny (pokles ER) → pokles čistého vývozu NX (dvojitý deficit!).
                  </p>
                )}
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REAL EXCHANGE RATE & PPP */}
      {tab === 'real-fx' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setNomRateE(26.8)
                setPriceRatio(25.0)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"
            >
              Cvičenie 3.1: E = 26,8 | P_d/P_f = 25 (ER = 1,072)
            </button>
            <button
              type="button"
              onClick={() => {
                setNomRateE(26.0)
                setPriceRatio(20.0)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Cvičenie 3.2a: E = 26 | P_d/P_f = 20 (ER = 1,30)
            </button>
            <button
              type="button"
              onClick={() => {
                setNomRateE(19.0)
                setPriceRatio(20.0)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            >
              Cvičenie 3.2b: E = 19 | P_d/P_f = 20 (ER = 0,95)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <KpiCard
              label="Reálny menový kurz (ER)"
              value={formatSk(erCalc, 3)}
              tone={pppStatus.tone}
              subtext="ER = E × (P_f / P_d)"
            />
            <KpiCard
              label="Kurz podľa parity kúpnej sily (E_PPP)"
              value={`${formatSk(ePpp, 2)} CZK/EUR`}
              tone="indigo"
              subtext="Nominálny kurz, pri ktorom ER = 1,00"
            />
            <KpiCard
              label="Hodnotenie podľa PPP"
              value={pppStatus.label}
              tone={pppStatus.tone}
              subtext={pppStatus.desc}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm text-slate-900">
                <div className="text-xs font-sans font-bold text-slate-500 uppercase mb-1">
                  Vzorec z 2. prednášky a 3. cvičenia
                </div>
                ER = E × (P_f / P_d) = {formatSk(nomRateE, 2)} / {formatSk(priceRatio, 1)} ={' '}
                <strong className="text-indigo-700 text-base">{formatSk(erCalc, 3)}</strong>
              </div>

              <SliderControl
                label="Nominálny menový kurz"
                symbol="E"
                value={nomRateE}
                min={10}
                max={35}
                step={0.1}
                displayValue={`${formatSk(nomRateE, 1)} CZK/EUR`}
                accentColor="blue"
                hint="Vyšší nominálny kurz E (depreciácia) zvyšuje ER (reálna depreciácia)."
                onChange={setNomRateE}
              />

              <SliderControl
                label="Pomer cenových hladín (koľkokrát vyššia je domáca P_d než P_f)"
                symbol="P_d / P_f"
                value={priceRatio}
                min={5}
                max={35}
                step={0.5}
                displayValue={`${formatSk(priceRatio, 1)}×`}
                accentColor="amber"
                hint="Domáca inflácia zvyšuje P_d/P_f → klesá ER (reálna apreciácia!) → zhoršuje export."
                onChange={setPriceRatio}
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <ExplainerBox title="Ako čítať ER na skúške" variant="tip" badge="Konvencia z prednášky">
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>
                    <strong>ER &gt; 1</strong> (napr. 1,072): Domáca mena je podľa PPP <strong>podhodnotená</strong>. Domáci tovar je v zahraničí lacnejší → <strong>rastie čistý vývoz NX</strong>.
                  </li>
                  <li>
                    <strong>ER &lt; 1</strong> (napr. 0,95): Domáca mena je <strong>nadhodnotená</strong> → podporuje dovoz, <strong>čistý vývoz klesá</strong>.
                  </li>
                  <li>
                    <strong>ER rastie</strong> = reálna depreciácia; <strong>ER klesá</strong> = reálna apreciácia.
                  </li>
                </ul>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MARSHALL-LERNER CONDITION */}
      {tab === 'marshall-lerner' && (
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setElX(0.7)
                setElM(0.3)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            >
              Skúška #12 (chyták!): ε_X = 0,7; ε_M = 0,3
            </button>
            <button
              type="button"
              onClick={() => {
                setElX(0.4)
                setElM(0.3)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100"
            >
              Cvičenie 3.6a: ε_X = 0,4; ε_M = 0,3
            </button>
            <button
              type="button"
              onClick={() => {
                setElX(0.8)
                setElM(0.5)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Splnená podmienka: ε_X = 0,8; ε_M = 0,5
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Marshall-Lernerova podmienka: ε_X + ε_M &gt; 1
                </h3>
              </div>
              <span className="font-mono text-lg font-extrabold px-3 py-1 rounded-xl bg-slate-100 text-slate-900">
                {formatSk(elX, 2)} + {formatSk(elM, 2)} = {formatSk(mlSum, 2)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <SliderControl
                label="Cenová elasticita vývozu"
                symbol="ε_X"
                value={elX}
                min={0}
                max={1.5}
                step={0.05}
                displayValue={formatSk(elX, 2)}
                accentColor="blue"
                onChange={setElX}
              />
              <SliderControl
                label="Cenová elasticita dovozu"
                symbol="ε_M"
                value={elM}
                min={0}
                max={1.5}
                step={0.05}
                displayValue={formatSk(elM, 2)}
                accentColor="emerald"
                onChange={setElM}
              />
            </div>

            <ExplainerBox
              title={mlResult.label}
              variant={mlSum > 1 ? 'success' : mlSum === 1 ? 'warning' : 'info'}
            >
              <p>{mlResult.text}</p>
            </ExplainerBox>
          </div>
        </div>
      )}
    </div>
  )
}
