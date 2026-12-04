import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import correctSoundFile from './assets/sounds/correct.mp3'
import wrongSoundFile from './assets/sounds/wrong.mp3'
import tickSoundFile from './assets/sounds/tick.mp3'

const electronAPI = window.electronAPI

const hexToRgba = (hex, opacity) => {
  const h = (hex || '').replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  if ([r, g, b].some((v) => isNaN(v))) return 'transparent'
  return `rgba(${r},${g},${b},${opacity / 100})`
}

function useDisplaySettings() {
  const [headerText, setHeaderText] = useState('')
  const [bgColor, setBgColor] = useState('#0f172a')
  const [bgImage, setBgImage] = useState('')
  const [textColorHeader, setTextColorHeader] = useState('#ffffff')
  const [textColorTeam, setTextColorTeam] = useState('#ffffff')
  const [textColorScore, setTextColorScore] = useState('#ffffff')
  const [textColorTimer, setTextColorTimer] = useState('#ffffff')
  const [fontHeader, setFontHeader] = useState('')
  const [fontTeam, setFontTeam] = useState('')
  const [fontScore, setFontScore] = useState('')
  const [fontTimer, setFontTimer] = useState('')
  const [fontSizeHeader, setFontSizeHeader] = useState(36)
  const [fontSizeTeam, setFontSizeTeam] = useState(24)
  const [fontSizeScore, setFontSizeScore] = useState(60)
  const [fontSizeTimer, setFontSizeTimer] = useState(48)
  const [posHeaderX, setPosHeaderX] = useState(0)
  const [posHeaderY, setPosHeaderY] = useState(0)
  const [posTeamX, setPosTeamX] = useState(0)
  const [posTeamY, setPosTeamY] = useState(0)
  const [posScoreX, setPosScoreX] = useState(0)
  const [posScoreY, setPosScoreY] = useState(0)
  const [posTimerX, setPosTimerX] = useState(0)
  const [posTimerY, setPosTimerY] = useState(0)
  const [teamGap, setTeamGap] = useState(80)
  const [fontWeightHeader, setFontWeightHeader] = useState('bold')
  const [fontWeightTeam, setFontWeightTeam] = useState('bold')
  const [fontWeightScore, setFontWeightScore] = useState('bold')
  const [fontWeightTimer, setFontWeightTimer] = useState('bold')
  const [popupWidth, setPopupWidth] = useState(900)
  const [popupHeight, setPopupHeight] = useState(500)
  const [popupBgColor, setPopupBgColor] = useState('#1e293b')
  const [popupBgImage, setPopupBgImage] = useState('')
  const [popupFont, setPopupFont] = useState('')
  const [popupFontSize, setPopupFontSize] = useState(36)
  const [popupTextColor, setPopupTextColor] = useState('#ffffff')
  const [popupOptionColor, setPopupOptionColor] = useState('#94a3b8')
  const [popupBadgeBgColor, setPopupBadgeBgColor] = useState('#ffffff')
  const [popupBadgeOpacity, setPopupBadgeOpacity] = useState(15)
  const [popupOptionBgColor, setPopupOptionBgColor] = useState('#ffffff')
  const [popupOptionBgOpacity, setPopupOptionBgOpacity] = useState(10)
  const [popupBorderColor, setPopupBorderColor] = useState('#ffffff')
  const [popupBorderWidth, setPopupBorderWidth] = useState(0)
  const [popupShadow, setPopupShadow] = useState(true)
  const [popupFontBadge, setPopupFontBadge] = useState('')
  const [popupFontQuestion, setPopupFontQuestion] = useState('')
  const [popupFontOption, setPopupFontOption] = useState('')
  const [popupBadgeFontSize, setPopupBadgeFontSize] = useState(14)
  const [popupBadgeBgPaddingX, setPopupBadgeBgPaddingX] = useState(12)
  const [popupBadgeBgPaddingY, setPopupBadgeBgPaddingY] = useState(4)
  const [popupBadgePosX, setPopupBadgePosX] = useState(0)
  const [popupBadgePosY, setPopupBadgePosY] = useState(0)
  const [popupOptionFontSize, setPopupOptionFontSize] = useState(20)
  const [popupOptionBgPaddingX, setPopupOptionBgPaddingX] = useState(24)
  const [popupOptionBgPaddingY, setPopupOptionBgPaddingY] = useState(12)
  const [popupOptionPosX, setPopupOptionPosX] = useState(0)
  const [popupOptionPosY, setPopupOptionPosY] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.getAllSettings().then((settings) => {
      if (settings.header_text) setHeaderText(settings.header_text)
      if (settings.bg_color) setBgColor(settings.bg_color)
      if (settings.bg_image) setBgImage(settings.bg_image)
      if (settings.text_color_header) setTextColorHeader(settings.text_color_header)
      if (settings.text_color_team) setTextColorTeam(settings.text_color_team)
      if (settings.text_color_score) setTextColorScore(settings.text_color_score)
      if (settings.text_color_timer) setTextColorTimer(settings.text_color_timer)
      if (settings.font_header) setFontHeader(settings.font_header)
      if (settings.font_team) setFontTeam(settings.font_team)
      if (settings.font_score) setFontScore(settings.font_score)
      if (settings.font_timer) setFontTimer(settings.font_timer)
      if (settings.font_size_header) setFontSizeHeader(parseInt(settings.font_size_header))
      if (settings.font_size_team) setFontSizeTeam(parseInt(settings.font_size_team))
      if (settings.font_size_score) setFontSizeScore(parseInt(settings.font_size_score))
      if (settings.font_size_timer) setFontSizeTimer(parseInt(settings.font_size_timer))
      if (settings.pos_header_x) setPosHeaderX(parseInt(settings.pos_header_x))
      if (settings.pos_header_y) setPosHeaderY(parseInt(settings.pos_header_y))
      if (settings.pos_team_x) setPosTeamX(parseInt(settings.pos_team_x))
      if (settings.pos_team_y) setPosTeamY(parseInt(settings.pos_team_y))
      if (settings.pos_score_x) setPosScoreX(parseInt(settings.pos_score_x))
      if (settings.pos_score_y) setPosScoreY(parseInt(settings.pos_score_y))
      if (settings.pos_timer_x) setPosTimerX(parseInt(settings.pos_timer_x))
      if (settings.pos_timer_y) setPosTimerY(parseInt(settings.pos_timer_y))
      if (settings.team_gap) setTeamGap(parseInt(settings.team_gap))
      if (settings.font_weight_header) setFontWeightHeader(settings.font_weight_header)
      if (settings.font_weight_team) setFontWeightTeam(settings.font_weight_team)
      if (settings.font_weight_score) setFontWeightScore(settings.font_weight_score)
      if (settings.font_weight_timer) setFontWeightTimer(settings.font_weight_timer)
      if (settings.popup_width) setPopupWidth(parseInt(settings.popup_width))
      if (settings.popup_height) setPopupHeight(parseInt(settings.popup_height))
      if (settings.popup_bg_color) setPopupBgColor(settings.popup_bg_color)
      if (settings.popup_bg_image) setPopupBgImage(settings.popup_bg_image)
      if (settings.popup_font) setPopupFont(settings.popup_font)
      if (settings.popup_font_size) setPopupFontSize(parseInt(settings.popup_font_size))
      if (settings.popup_text_color) setPopupTextColor(settings.popup_text_color)
      if (settings.popup_option_color) setPopupOptionColor(settings.popup_option_color)
      if (settings.popup_badge_bg_color) setPopupBadgeBgColor(settings.popup_badge_bg_color)
      if (settings.popup_badge_opacity) setPopupBadgeOpacity(parseInt(settings.popup_badge_opacity))
      if (settings.popup_option_bg_color) setPopupOptionBgColor(settings.popup_option_bg_color)
      if (settings.popup_option_bg_opacity) setPopupOptionBgOpacity(parseInt(settings.popup_option_bg_opacity))
      if (settings.popup_border_color) setPopupBorderColor(settings.popup_border_color)
      if (settings.popup_border_width) setPopupBorderWidth(parseInt(settings.popup_border_width))
      if (settings.popup_shadow) setPopupShadow(settings.popup_shadow === 'true')
      if (settings.popup_font_badge) setPopupFontBadge(settings.popup_font_badge)
      if (settings.popup_font_question) setPopupFontQuestion(settings.popup_font_question)
      if (settings.popup_font_option) setPopupFontOption(settings.popup_font_option)
      if (settings.popup_badge_font_size) setPopupBadgeFontSize(parseInt(settings.popup_badge_font_size))
      if (settings.popup_badge_bg_padding_x) setPopupBadgeBgPaddingX(parseInt(settings.popup_badge_bg_padding_x))
      if (settings.popup_badge_bg_padding_y) setPopupBadgeBgPaddingY(parseInt(settings.popup_badge_bg_padding_y))
      if (settings.popup_badge_pos_x) setPopupBadgePosX(parseInt(settings.popup_badge_pos_x))
      if (settings.popup_badge_pos_y) setPopupBadgePosY(parseInt(settings.popup_badge_pos_y))
      if (settings.popup_option_font_size) setPopupOptionFontSize(parseInt(settings.popup_option_font_size))
      if (settings.popup_option_bg_padding_x) setPopupOptionBgPaddingX(parseInt(settings.popup_option_bg_padding_x))
      if (settings.popup_option_bg_padding_y) setPopupOptionBgPaddingY(parseInt(settings.popup_option_bg_padding_y))
      if (settings.popup_option_pos_x) setPopupOptionPosX(parseInt(settings.popup_option_pos_x))
      if (settings.popup_option_pos_y) setPopupOptionPosY(parseInt(settings.popup_option_pos_y))

      setIsLoading(false)
    })

    electronAPI.onSettingsUpdate((data) => {
      switch (data.key) {
        case 'header_text': setHeaderText(data.value); break
        case 'bg_color': setBgColor(data.value); break
        case 'bg_image': setBgImage(data.value); break
        case 'text_color_header': setTextColorHeader(data.value); break
        case 'text_color_team': setTextColorTeam(data.value); break
        case 'text_color_score': setTextColorScore(data.value); break
        case 'text_color_timer': setTextColorTimer(data.value); break
        case 'font_header': setFontHeader(data.value); break
        case 'font_team': setFontTeam(data.value); break
        case 'font_score': setFontScore(data.value); break
        case 'font_timer': setFontTimer(data.value); break
        case 'font_size_header': setFontSizeHeader(parseInt(data.value)); break
        case 'font_size_team': setFontSizeTeam(parseInt(data.value)); break
        case 'font_size_score': setFontSizeScore(parseInt(data.value)); break
        case 'font_size_timer': setFontSizeTimer(parseInt(data.value)); break
        case 'pos_header_x': setPosHeaderX(parseInt(data.value)); break
        case 'pos_header_y': setPosHeaderY(parseInt(data.value)); break
        case 'pos_team_x': setPosTeamX(parseInt(data.value)); break
        case 'pos_team_y': setPosTeamY(parseInt(data.value)); break
        case 'pos_score_x': setPosScoreX(parseInt(data.value)); break
        case 'pos_score_y': setPosScoreY(parseInt(data.value)); break
        case 'pos_timer_x': setPosTimerX(parseInt(data.value)); break
        case 'pos_timer_y': setPosTimerY(parseInt(data.value)); break
        case 'team_gap': setTeamGap(parseInt(data.value)); break
        case 'font_weight_header': setFontWeightHeader(data.value); break
        case 'font_weight_team': setFontWeightTeam(data.value); break
        case 'font_weight_score': setFontWeightScore(data.value); break
        case 'font_weight_timer': setFontWeightTimer(data.value); break
        case 'popup_width': setPopupWidth(parseInt(data.value)); break
        case 'popup_height': setPopupHeight(parseInt(data.value)); break
        case 'popup_bg_color': setPopupBgColor(data.value); break
        case 'popup_bg_image': setPopupBgImage(data.value); break
        case 'popup_font': setPopupFont(data.value); break
        case 'popup_font_size': setPopupFontSize(parseInt(data.value)); break
        case 'popup_text_color': setPopupTextColor(data.value); break
        case 'popup_option_color': setPopupOptionColor(data.value); break
        case 'popup_badge_bg_color': setPopupBadgeBgColor(data.value); break
        case 'popup_badge_opacity': setPopupBadgeOpacity(parseInt(data.value)); break
        case 'popup_option_bg_color': setPopupOptionBgColor(data.value); break
        case 'popup_option_bg_opacity': setPopupOptionBgOpacity(parseInt(data.value)); break
        case 'popup_border_color': setPopupBorderColor(data.value); break
        case 'popup_border_width': setPopupBorderWidth(parseInt(data.value)); break
        case 'popup_shadow': setPopupShadow(data.value === 'true'); break
        case 'popup_font_badge': setPopupFontBadge(data.value); break
        case 'popup_font_question': setPopupFontQuestion(data.value); break
        case 'popup_font_option': setPopupFontOption(data.value); break
        case 'popup_badge_font_size': setPopupBadgeFontSize(parseInt(data.value)); break
        case 'popup_badge_bg_padding_x': setPopupBadgeBgPaddingX(parseInt(data.value)); break
        case 'popup_badge_bg_padding_y': setPopupBadgeBgPaddingY(parseInt(data.value)); break
        case 'popup_badge_pos_x': setPopupBadgePosX(parseInt(data.value)); break
        case 'popup_badge_pos_y': setPopupBadgePosY(parseInt(data.value)); break
        case 'popup_option_font_size': setPopupOptionFontSize(parseInt(data.value)); break
        case 'popup_option_bg_padding_x': setPopupOptionBgPaddingX(parseInt(data.value)); break
        case 'popup_option_bg_padding_y': setPopupOptionBgPaddingY(parseInt(data.value)); break
        case 'popup_option_pos_x': setPopupOptionPosX(parseInt(data.value)); break
        case 'popup_option_pos_y': setPopupOptionPosY(parseInt(data.value)); break
      }
    })
  }, [])

  return {
    headerText, setHeaderText, bgColor, setBgColor, bgImage, setBgImage,
    textColorHeader, setTextColorHeader, textColorTeam, setTextColorTeam,
    textColorScore, setTextColorScore, textColorTimer, setTextColorTimer,
    fontHeader, setFontHeader, fontTeam, setFontTeam, fontScore, setFontScore, fontTimer, setFontTimer,
    fontSizeHeader, setFontSizeHeader, fontSizeTeam, setFontSizeTeam,
    fontSizeScore, setFontSizeScore, fontSizeTimer, setFontSizeTimer,
    posHeaderX, setPosHeaderX, posHeaderY, setPosHeaderY,
    posTeamX, setPosTeamX, posTeamY, setPosTeamY,
    posScoreX, setPosScoreX, posScoreY, setPosScoreY,
    posTimerX, setPosTimerX, posTimerY, setPosTimerY,
    teamGap, setTeamGap,
    fontWeightHeader, setFontWeightHeader, fontWeightTeam, setFontWeightTeam,
    fontWeightScore, setFontWeightScore, fontWeightTimer, setFontWeightTimer,
    popupWidth, setPopupWidth, popupHeight, setPopupHeight,
    popupBgColor, setPopupBgColor, popupBgImage, setPopupBgImage,
    popupFont, setPopupFont, popupFontSize, setPopupFontSize,
    popupTextColor, setPopupTextColor, popupOptionColor, setPopupOptionColor,
    popupBadgeBgColor, setPopupBadgeBgColor, popupBadgeOpacity, setPopupBadgeOpacity,
    popupOptionBgColor, setPopupOptionBgColor, popupOptionBgOpacity, setPopupOptionBgOpacity,
    popupBorderColor, setPopupBorderColor, popupBorderWidth, setPopupBorderWidth, popupShadow, setPopupShadow,
    popupFontBadge, setPopupFontBadge, popupFontQuestion, setPopupFontQuestion, popupFontOption, setPopupFontOption,
    popupBadgeFontSize, setPopupBadgeFontSize,
    popupBadgeBgPaddingX, setPopupBadgeBgPaddingX, popupBadgeBgPaddingY, setPopupBadgeBgPaddingY,
    popupBadgePosX, setPopupBadgePosX, popupBadgePosY, setPopupBadgePosY,
    popupOptionFontSize, setPopupOptionFontSize,
    popupOptionBgPaddingX, setPopupOptionBgPaddingX, popupOptionBgPaddingY, setPopupOptionBgPaddingY,
    popupOptionPosX, setPopupOptionPosX, popupOptionPosY, setPopupOptionPosY,
    isLoading,
  }
}

function Display() {
  const [teams, setTeams] = useState([])
  const [effect, setEffect] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [timer, setTimer] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const correctSound = useRef(null)
  const wrongSound = useRef(null)
  const tickSound = useRef(null)

  useEffect(() => {
    if (correctSound.current == null) correctSound.current = new Audio(correctSoundFile)
    if (wrongSound.current == null) wrongSound.current = new Audio(wrongSoundFile)
    if (tickSound.current == null) tickSound.current = new Audio(tickSoundFile)
  }, [])

  const {
    headerText, bgColor, bgImage,
    textColorHeader, textColorTeam, textColorScore, textColorTimer,
    fontHeader, fontTeam, fontScore, fontTimer,
    fontSizeHeader, fontSizeTeam, fontSizeScore, fontSizeTimer,
    posHeaderX, posHeaderY, posTeamX, posTeamY, posScoreX, posScoreY, posTimerX, posTimerY,
    teamGap,
    fontWeightHeader, fontWeightTeam, fontWeightScore, fontWeightTimer,
    popupWidth, popupHeight, popupBgColor, popupBgImage, popupFont, popupFontSize,
    popupTextColor, popupOptionColor, popupBadgeBgColor, popupBadgeOpacity,
    popupOptionBgColor, popupOptionBgOpacity, popupBorderColor, popupBorderWidth, popupShadow,
    popupFontBadge, popupFontQuestion, popupFontOption,
    popupBadgeFontSize, popupBadgeBgPaddingX, popupBadgeBgPaddingY, popupBadgePosX, popupBadgePosY,
    popupOptionFontSize, popupOptionBgPaddingX, popupOptionBgPaddingY, popupOptionPosX, popupOptionPosY,
  } = useDisplaySettings()

  const [activeSoal, setActiveSoal] = useState(null)
  const [popupClosing, setPopupClosing] = useState(false)
  const popupCloseTimer = useRef(null)

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.getTeams().then(setTeams)

    electronAPI.onTeamsUpdate((data) => {
      setTeams(data)
    })
  }, [])

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.onScoreEffect((data) => {
      setEffect(data)

      setTimeout(() => {
        setEffect(null)
      }, 1000)
    })
  }, [])

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.onFeedback((type) => {
      setFeedback(type)

      if (type === 'correct') {
        correctSound.current.currentTime = 0
        correctSound.current.play()
      } else {
        wrongSound.current.currentTime = 0
        wrongSound.current.play()
      }

      setTimeout(() => {
        setFeedback(null)
      }, 1000)
    })
  }, [])

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.onTimerUpdate((time) => {
      setTimer(time)

      if (time > 0) {
        tickSound.current.currentTime = 0
        tickSound.current.play()
      }
    })

    electronAPI.onTimerVisibility((visible) => {
      setIsVisible(visible)
    })
  }, [])

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.onShowQuestion((soal) => {
      if (popupCloseTimer.current) {
        clearTimeout(popupCloseTimer.current)
        popupCloseTimer.current = null
      }
      setPopupClosing(false)
      setActiveSoal(soal)
    })

    electronAPI.onHideQuestion(() => {
      setPopupClosing(true)
      popupCloseTimer.current = setTimeout(() => {
        setActiveSoal(null)
        setPopupClosing(false)
        popupCloseTimer.current = null
      }, 200)
    })

    return () => {
      if (popupCloseTimer.current) clearTimeout(popupCloseTimer.current)
    }
  }, [])

  useEffect(() => {
    const fonts = [
      { data: fontHeader, name: 'CerdasHeader' },
      { data: fontTeam, name: 'CerdasTeam' },
      { data: fontScore, name: 'CerdasScore' },
      { data: fontTimer, name: 'CerdasTimer' },
      { data: popupFont, name: 'CerdasPopup' },
      { data: popupFontBadge, name: 'CerdasPopupBadge' },
      { data: popupFontQuestion, name: 'CerdasPopupQuestion' },
      { data: popupFontOption, name: 'CerdasPopupOption' },
    ]
    Promise.all(fonts.map((f) => {
      if (!f.data) return Promise.resolve()
      const fontFace = new FontFace(f.name, `url(${f.data})`)
      return fontFace.load().then(() => {
        document.fonts.add(fontFace)
      }).catch(() => {})
    }))
  }, [fontHeader, fontTeam, fontScore, fontTimer, popupFont, popupFontBadge, popupFontQuestion, popupFontOption])

  return (
    <div
      className="h-screen w-screen flex flex-col relative"
      style={{
        backgroundColor: bgColor,
        color: textColorHeader,
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="h-[12%] flex items-center justify-center" style={{ transform: `translate(${posHeaderX}px, ${posHeaderY}px)` }}>
        <h1 className="tracking-widest" style={{ color: textColorHeader, fontFamily: fontHeader ? 'CerdasHeader' : undefined, fontSize: `${fontSizeHeader}px`, fontWeight: fontWeightHeader }}>
          {headerText}
        </h1>
      </div>

      <div className="h-[78%] flex flex-col items-center justify-center relative">
        <div className="flex" style={{ gap: `${teamGap}px` }}>
          {teams.map((team) => (
            <div key={team.id} className="text-center relative" style={{ transform: `translate(${posTeamX}px, ${posTeamY}px)` }}>
              <h2 style={{ color: textColorTeam, fontFamily: fontTeam ? 'CerdasTeam' : undefined, fontSize: `${fontSizeTeam}px`, fontWeight: fontWeightTeam }}>{team.name}</h2>

              <div style={{ color: textColorScore, fontFamily: fontScore ? 'CerdasScore' : undefined, fontSize: `${fontSizeScore}px`, fontWeight: fontWeightScore, transform: `translate(${posScoreX}px, ${posScoreY}px)` }}>
                {team.score}
              </div>

              {effect && effect.teamId === team.id && (
                <div
                  className={`absolute left-1/2 -translate-x-1/2 animate-score-pop ${
                    effect.change > 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                  style={{ top: 0, fontSize: `${fontSizeScore * 0.8}px` }}
                >
                  {effect.change > 0 ? `+${effect.change}` : effect.change}
                </div>
              )}
            </div>
          ))}
        </div>

        {isVisible && (
          <div className="absolute bottom-10 animate-timer-pulse" style={{ color: textColorTimer, fontFamily: fontTimer ? 'CerdasTimer' : undefined, fontSize: `${fontSizeTimer}px`, fontWeight: fontWeightTimer, transform: `translate(${posTimerX}px, ${posTimerY}px)` }}>
            {timer}
          </div>
        )}
      </div>


      {activeSoal && (
        <div className={`absolute inset-0 flex items-center justify-center z-40 p-10 ${popupClosing ? 'animate-popup-out' : 'animate-popup-in'}`}>
          <div
            className={`relative rounded-lg flex flex-col justify-center items-center text-center p-10 ${popupShadow ? 'shadow-2xl' : ''}`}
            style={{
              width: `${popupWidth}px`,
              height: `${popupHeight}px`,
              maxWidth: '100%',
              maxHeight: '100%',
              backgroundColor: popupBgColor,
              backgroundImage: popupBgImage ? `url(${popupBgImage})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              color: popupTextColor,
              fontFamily: popupFont ? 'CerdasPopup' : undefined,
              border: popupBorderWidth > 0 ? `${popupBorderWidth}px solid ${popupBorderColor}` : undefined,
            }}
          >
            <span
              className="absolute top-3 left-3 rounded-full font-bold uppercase tracking-widest"
              style={{
                backgroundColor: hexToRgba(popupBadgeBgColor, popupBadgeOpacity),
                color: popupOptionColor,
                fontFamily: popupFontBadge ? 'CerdasPopupBadge' : undefined,
                fontSize: `${popupBadgeFontSize}px`,
                padding: `${popupBadgeBgPaddingY}px ${popupBadgeBgPaddingX}px`,
                transform: `translate(${popupBadgePosX}px, ${popupBadgePosY}px)`,
              }}
            >
              {activeSoal.type === 'pilihan_ganda' ? 'Pilihan Ganda' : activeSoal.type === 'benar_salah' ? 'Benar / Salah' : activeSoal.type === 'essay' ? 'Essay' : 'Isian'}
            </span>
            <p
              className="tracking-wide leading-relaxed"
              style={{ fontSize: `${popupFontSize}px`, fontWeight: 'bold', fontFamily: popupFontQuestion ? 'CerdasPopupQuestion' : undefined }}
            >
              {activeSoal.question}
            </p>
            {activeSoal.type === 'pilihan_ganda' && activeSoal.options && (
              <div
                className="mt-8 grid gap-3"
                style={{ gridTemplateColumns: activeSoal.options.length > 2 ? '1fr 1fr' : '1fr' }}
              >
                {activeSoal.options.map((opt, i) => (
                  <div
                    key={i}
                    className="rounded text-left"
                    style={{
                      backgroundColor: hexToRgba(popupOptionBgColor, popupOptionBgOpacity),
                      color: popupOptionColor,
                      fontSize: `${popupOptionFontSize}px`,
                      fontWeight: 'bold',
                      fontFamily: popupFontOption ? 'CerdasPopupOption' : undefined,
                      padding: `${popupOptionBgPaddingY}px ${popupOptionBgPaddingX}px`,
                      transform: `translate(${popupOptionPosX}px, ${popupOptionPosY}px)`,
                    }}
                  >
                    <span className="mr-2 font-bold">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            feedback === 'correct' ? 'animate-flicker' : ''
          }`}
          style={{
            backgroundColor:
              feedback === 'correct'
                ? 'rgba(0,255,0,0.8)'
                : 'rgba(255,0,0,0.8)'
          }}
        >
          <svg viewBox="0 0 24 24" className="w-[70vh] h-[70vh]" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            {feedback === 'correct' ? (
              <path d="M5 13l4 4L19 7" />
            ) : (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6l-12 12" />
              </>
            )}
          </svg>
        </div>
      )}
    </div>
  )
}

function Control() {
  const [teamName, setTeamName] = useState('')
  const [teams, setTeams] = useState([])
  const [selectedTeam, setSelectedTeam] = useState('')
  const [value, setValue] = useState(0)
  const [history, setHistory] = useState([])
  const [files, setFiles] = useState([])
  const [historyArchives, setHistoryArchives] = useState([])
  const [timeInput, setTimeInput] = useState('')
  const [activeTab, setActiveTab] = useState('soal')
  const [soalList, setSoalList] = useState([])
  const [originalSoalList, setOriginalSoalList] = useState([])
  const [isSoalGrouped, setIsSoalGrouped] = useState(false)
  const [activeSoalId, setActiveSoalId] = useState(null)
  const [exporting, setExporting] = useState(false)
  const [fontHeaderName, setFontHeaderName] = useState('')
  const [fontTeamName, setFontTeamName] = useState('')
  const [fontScoreName, setFontScoreName] = useState('')
  const [fontTimerName, setFontTimerName] = useState('')
  const [notification, setNotification] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [confirmHistoryReset, setConfirmHistoryReset] = useState(false)
  const [confirmArchiveDelete, setConfirmArchiveDelete] = useState(null)
  const [resettingHistory, setResettingHistory] = useState(false)
  const [exportingHistory, setExportingHistory] = useState(false)
  const [deletingArchive, setDeletingArchive] = useState(null)

  const {
    headerText, setHeaderText,
    bgColor, setBgColor,
    bgImage, setBgImage,
    textColorHeader, setTextColorHeader,
    textColorTeam, setTextColorTeam,
    textColorScore, setTextColorScore,
    textColorTimer, setTextColorTimer,
    fontHeader, setFontHeader,
    fontTeam, setFontTeam,
    fontScore, setFontScore,
    fontTimer, setFontTimer,
    fontSizeHeader, setFontSizeHeader,
    fontSizeTeam, setFontSizeTeam,
    fontSizeScore, setFontSizeScore,
    fontSizeTimer, setFontSizeTimer,
    posHeaderX, setPosHeaderX, posHeaderY, setPosHeaderY,
    posTeamX, setPosTeamX, posTeamY, setPosTeamY,
    posScoreX, setPosScoreX, posScoreY, setPosScoreY,
    posTimerX, setPosTimerX, posTimerY, setPosTimerY,
    teamGap, setTeamGap,
    fontWeightHeader, setFontWeightHeader,
    fontWeightTeam, setFontWeightTeam,
    fontWeightScore, setFontWeightScore,
    fontWeightTimer, setFontWeightTimer,
    popupWidth, setPopupWidth,
    popupHeight, setPopupHeight,
    popupBgColor, setPopupBgColor,
    popupBgImage, setPopupBgImage,
    popupFont, setPopupFont,
    popupFontSize, setPopupFontSize,
    popupTextColor, setPopupTextColor,
    popupOptionColor, setPopupOptionColor,
    popupBadgeBgColor, setPopupBadgeBgColor,
    popupBadgeOpacity, setPopupBadgeOpacity,
    popupOptionBgColor, setPopupOptionBgColor,
    popupOptionBgOpacity, setPopupOptionBgOpacity,
    popupBorderColor, setPopupBorderColor,
    popupBorderWidth, setPopupBorderWidth,
    popupShadow, setPopupShadow,
    popupFontBadge, setPopupFontBadge,
    popupFontQuestion, setPopupFontQuestion,
    popupFontOption, setPopupFontOption,
    popupBadgeFontSize, setPopupBadgeFontSize,
    popupBadgeBgPaddingX, setPopupBadgeBgPaddingX,
    popupBadgeBgPaddingY, setPopupBadgeBgPaddingY,
    popupBadgePosX, setPopupBadgePosX,
    popupBadgePosY, setPopupBadgePosY,
    popupOptionFontSize, setPopupOptionFontSize,
    popupOptionBgPaddingX, setPopupOptionBgPaddingX,
    popupOptionBgPaddingY, setPopupOptionBgPaddingY,
    popupOptionPosX, setPopupOptionPosX,
    popupOptionPosY, setPopupOptionPosY,
    isLoading,
  } = useDisplaySettings()

  const readFileAsDataURL = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target.result)
      reader.readAsDataURL(file)
    })
  }

  useEffect(() => {
    if (!electronAPI) return

    electronAPI.getTeams().then(setTeams)

    electronAPI.onTeamsUpdate((data) => {
      setTeams(data)
    })

    electronAPI.getHistory().then(setHistory)

    electronAPI.onHistoryUpdate((data) => {
      setHistory(data)
    })

    electronAPI.getSavedFiles().then(setFiles)
    electronAPI.getHistoryArchives().then(setHistoryArchives).catch((err) => setNotification('Gagal memuat arsip history: ' + err.message))

    electronAPI.onHistoryResetResult((result) => {
      setResettingHistory(false)
      setConfirmHistoryReset(false)
      setNotification(result.empty ? 'History masih kosong' : `History diarsipkan: ${result.file} (${result.count} baris)`)
      if (!result.empty) electronAPI.getHistoryArchives().then(setHistoryArchives)
    })

    electronAPI.onSaveSuccess((file) => {
      setNotification('Tersimpan: ' + file)
      electronAPI.getSavedFiles().then(setFiles)
    })

    electronAPI.onOperationError((msg) => {
      setResettingHistory(false)
      setDeletingArchive(null)
      setExportingHistory(false)
      setNotification(msg)
    })
  }, [])

  const handleExportHistoryCsv = async (archiveFile = '') => {
    setExportingHistory(true)
    try {
      const result = await electronAPI?.exportHistoryCsv(archiveFile)
      if (result?.filePath) setNotification('CSV tersimpan: ' + result.filePath.split(/[\\/]/).pop())
      else if (result?.canceled) setNotification('Export CSV dibatalkan')
      else if (result?.error) setNotification('Gagal export CSV: ' + result.error)
    } catch (err) {
      setNotification('Gagal export CSV: ' + err.message)
    } finally {
      setExportingHistory(false)
    }
  }

  const handleDeleteHistoryArchive = async (fileName) => {
    setDeletingArchive(fileName)
    try {
      const result = await electronAPI?.deleteHistoryArchive(fileName)
      if (result?.deleted) {
        setConfirmArchiveDelete(null)
        setNotification('Arsip dihapus permanen: ' + result.fileName)
        setHistoryArchives(await electronAPI.getHistoryArchives())
      }
    } catch (err) {
      setDeletingArchive(null)
      setNotification('Gagal menghapus arsip: ' + err.message)
    } finally {
      setDeletingArchive(null)
    }
  }

  useEffect(() => {
    if (!notification) return
    const t = setTimeout(() => setNotification(''), 3000)
    return () => clearTimeout(t)
  }, [notification])

  const handleAddTeam = () => {
    if (!teamName.trim()) return
    electronAPI?.addTeam(teamName)
    setTeamName('')
  }

  const handleAddScore = () => {
    if (!selectedTeam || value === '') return

    electronAPI?.updateTeamScore({
      teamId: selectedTeam,
      value: parseInt(value),
      type: 'add'
    })
  }

  const handleMinusScore = () => {
    if (!selectedTeam || value === '') return

    electronAPI?.updateTeamScore({
      teamId: selectedTeam,
      value: parseInt(value),
      type: 'minus'
    })
  }

  const handleSetSetting = (key, val) => {
    electronAPI?.setSetting(key, String(val))
  }

  const parseCSV = (text) => {
    const rows = []
    let row = []
    let cell = ''
    let inQuotes = false

    for (let i = 0; i < text.length; i++) {
      const c = text[i]
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') {
            cell += '"'
            i++
          } else {
            inQuotes = false
          }
        } else {
          cell += c
        }
      } else if (c === '"') {
        inQuotes = true
      } else if (c === ',') {
        row.push(cell)
        cell = ''
      } else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++
        row.push(cell)
        cell = ''
        if (row.some((x) => x.trim() !== '')) rows.push(row)
        row = []
      } else {
        cell += c
      }
    }
    row.push(cell)
    if (row.some((x) => x.trim() !== '')) rows.push(row)

    const header = rows[0].map((h) => h.trim().toLowerCase())
    const data = rows.slice(1)

    return data.map((r) => {
      const obj = {}
      header.forEach((h, idx) => { obj[h] = (r[idx] || '').trim() })
      return obj
    })
  }

  const csvToSoal = (records) => {
    return records
      .filter((r) => r.question)
      .map((r, i) => {
        const type = (r.type || 'isian').trim().toLowerCase().replace(/[-\s]+/g, '_')
        let normalizedType = 'isian'
        if (type === 'pilihan_ganda' || type === 'pg' || type === 'multiple_choice') normalizedType = 'pilihan_ganda'
        else if (type === 'benar_salah' || type === 'true_false' || type === 'bs') normalizedType = 'benar_salah'
        else if (type === 'essay') normalizedType = 'essay'

        const options = []
        if (normalizedType === 'pilihan_ganda') {
          for (const letter of ['a', 'b', 'c', 'd', 'e']) {
            const val = r['option_' + letter] || r[letter]
            if (val) options.push(val)
          }
        }

        return {
          id: 'soal-' + Date.now() + '-' + i,
          type: normalizedType,
          question: r.question,
          options: options.length > 0 ? options : undefined,
          answer: r.answer || ''
        }
      })
  }

  const handleSoalFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    e.target.value = ''

    try {
      const text = await file.text()
      let parsed = []

      if (file.name.toLowerCase().endsWith('.csv')) {
        const records = parseCSV(text)
        parsed = csvToSoal(records)
      } else {
        const json = JSON.parse(text)
        const arr = Array.isArray(json) ? json : (json.soal || [])
        parsed = arr.map((s, i) => ({
          id: 'soal-' + Date.now() + '-' + i,
          type: (s.type || 'isian').toString().toLowerCase().replace(/[-\s]+/g, '_'),
          question: s.question || '',
          options: Array.isArray(s.options) ? s.options.filter((option) => typeof option === 'string' && option.trim()) : undefined,
          answer: s.answer || ''
        }))
      }

      const valid = parsed.filter((s) => s.question)
      if (valid.length === 0) {
        setNotification('File tidak berisi soal yang valid')
        return
      }
      setSoalList(valid)
      setOriginalSoalList(valid)
      setIsSoalGrouped(false)
      setActiveSoalId(null)
      electronAPI?.hideQuestion()
      setNotification('Loaded ' + valid.length + ' soal')
    } catch (err) {
      setNotification('Gagal membaca file: ' + err.message)
    }
  }

  const toggleSoalGrouping = () => {
    if (isSoalGrouped) {
      setSoalList(originalSoalList)
      setIsSoalGrouped(false)
      return
    }

    const grouped = []
    const types = [...new Set(originalSoalList.map((soal) => soal.type))]
    for (const type of types) {
      grouped.push({ groupType: type })
      grouped.push(...originalSoalList.filter((soal) => soal.type === type))
    }
    setSoalList(grouped)
    setIsSoalGrouped(true)
  }

  const toggleSoal = (soal) => {
    if (activeSoalId === soal.id) {
      setActiveSoalId(null)
      electronAPI?.hideQuestion()
    } else {
      setActiveSoalId(soal.id)
      electronAPI?.showQuestion(soal)
    }
  }

  const handleExportPng = async () => {
    setExporting(true)
    try {
      const result = await electronAPI?.exportDisplayPng()
      if (result && !result.canceled) {
        setNotification('Gambar tersimpan: ' + (result.filePath || '').split(/[\\/]/).pop())
      } else if (result && result.canceled && !result.error) {
        setNotification('Export dibatalkan')
      } else if (result && result.error) {
        setNotification('Gagal export: ' + result.error)
      }
    } catch (err) {
      setNotification('Gagal export: ' + err.message)
    } finally {
      setExporting(false)
    }
  }

  return (
      <div className="control-panel min-h-screen bg-slate-100 p-4 text-slate-900">
        {isLoading && <div className="text-center py-4 text-gray-500">Memuat...</div>}
        {!isLoading && (<>
        {notification && (
          <div role="status" className="fixed top-4 right-4 max-w-[calc(100%-2rem)] break-words bg-blue-700 px-4 py-2 text-sm text-white shadow-lg z-50">
            {notification}
          </div>
        )}

        <h1 className="mb-4 flex items-center justify-center gap-2 text-2xl font-bold">
          <img src="./logo-scoretrix.svg" alt="" aria-hidden="true" width="32" height="32" className="h-8 w-8" />
          <span>CONTROL PANEL</span>
        </h1>

        <div className="flex flex-col gap-4 min-[760px]:flex-row min-[760px]:items-start">
          {/* KOLOM KIRI: OPERATOR (selalu tampil) */}
          <div className="min-[760px]:w-[min(40vw,440px)] min-[760px]:shrink-0 min-[760px]:overflow-y-auto min-[760px]:max-h-[calc(100vh-7rem)]">

          {/* CARD: TIM */}
          <div className="mb-4 border border-slate-300 bg-white p-4">
            <h2 className="font-bold text-lg mb-3">TIM</h2>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Nama Tim"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                aria-label="Nama Tim"
                className="min-w-0 flex-1 text-sm"
              />
              <button onClick={handleAddTeam} className="bg-blue-700 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-800">
                Tambah
              </button>
            </div>
            <ul className="space-y-1">
              {teams.map((team) => (
                <li key={team.id} className="flex items-center justify-between gap-2 bg-slate-100 px-3 py-2 text-sm">
                  <span className="min-w-0 break-words font-medium">{team.name} — <span className="font-bold tabular-nums">{team.score}</span></span>
                  {confirmDelete === team.id ? (
                    <span className="flex gap-1">
                      <button onClick={() => {
                        electronAPI?.deleteTeam(team.id)
                        setConfirmDelete(null)
                      }} className="border border-red-700 px-2 py-1 text-xs font-bold text-red-700 hover:bg-red-50">Yakin?</button>
                      <button onClick={() => setConfirmDelete(null)} className="border border-slate-500 px-2 py-1 text-xs text-slate-700 hover:bg-slate-200">Batal</button>
                    </span>
                  ) : (
                    <button onClick={() => setConfirmDelete(team.id)} className="px-2 py-1 text-lg leading-none text-red-700 hover:bg-red-50" aria-label={`Hapus tim ${team.name}`}>&times;</button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* CARD: SKOR */}
          <div className="mb-4 border border-slate-300 bg-white p-4">
            <h2 className="font-bold text-lg mb-3">SKOR</h2>
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => electronAPI?.sendFeedback('correct')}
                className="flex items-center gap-1 bg-green-700 text-white px-4 py-2 text-sm font-semibold hover:bg-green-800"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"><path d="M5 13l4 4L19 7"/></svg>
                BENAR
              </button>
              <button
                onClick={() => electronAPI?.sendFeedback('wrong')}
                className="flex items-center gap-1 bg-red-700 text-white px-4 py-2 text-sm font-semibold hover:bg-red-800"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"><path d="M6 6l12 12"/><path d="M18 6l-12 12"/></svg>
                SALAH
              </button>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <select
                aria-label="Pilih Tim"
                onChange={(e) => setSelectedTeam(parseInt(e.target.value))}
                className="flex-1 min-w-[120px] text-sm"
              >
                <option value="">Pilih Tim</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Skor"
                aria-label="Skor"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="border p-2 text-sm w-20"
              />
              <button onClick={handleAddScore} className="bg-green-700 text-white px-3 py-2 text-sm font-semibold hover:bg-green-800">+ Tambah</button>
              <button onClick={handleMinusScore} className="bg-red-700 text-white px-3 py-2 text-sm font-semibold hover:bg-red-800">- Kurang</button>
            </div>
          </div>

          {/* CARD: TIMER */}
          <div className="border border-slate-300 bg-white p-4">
            <h2 className="font-bold text-lg mb-3">TIMER</h2>
            <div className="flex gap-2 mb-3">
              <input
                type="number"
                placeholder="Detik"
                aria-label="Durasi timer (detik)"
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                className="border p-2 text-sm w-24"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => electronAPI?.startTimer(Number(timeInput))} className="bg-blue-700 text-white px-3 py-2 text-sm font-semibold hover:bg-blue-800">Start</button>
              <button onClick={() => electronAPI?.pauseTimer()} className="bg-yellow-300 text-slate-900 px-3 py-2 text-sm font-semibold hover:bg-yellow-400">Pause</button>
              <button onClick={() => electronAPI?.resumeTimer()} className="bg-green-700 text-white px-3 py-2 text-sm font-semibold hover:bg-green-800">Resume</button>
              <button onClick={() => electronAPI?.resetTimer()} className="bg-slate-200 text-slate-900 px-3 py-2 text-sm font-semibold hover:bg-slate-300">Reset</button>
            </div>
          </div>
      </div>
      {/* KOLOM KANAN: tab Soal / Tampilan / Histori */}
       <div className="min-w-0 flex-1 min-[760px]:overflow-y-auto min-[760px]:max-h-[calc(100vh-7rem)]">
        <div className="mb-4 flex gap-1 border border-slate-300 bg-slate-200 p-1">
          {[
            { id: 'soal', label: 'Soal' },
            { id: 'tampilan', label: 'Tampilan' },
            { id: 'histori', label: 'Histori' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`flex-1 px-2 py-2 text-sm font-semibold ${
                activeTab === tab.id
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

      {activeTab === 'soal' && (
      <div className="mb-4 border border-slate-300 bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-lg">SOAL</h2>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleSoalGrouping}
              disabled={originalSoalList.length === 0}
              className="border border-blue-700 text-blue-700 px-3 py-2 text-xs font-semibold enabled:hover:bg-blue-50 disabled:opacity-50"
            >
              {isSoalGrouped ? 'Urutan Asli' : 'Kelompokkan Tipe'}
            </button>
            <input
              type="file"
              aria-label="Impor soal"
              accept=".json,.csv"
              onChange={handleSoalFile}
              className="w-56 text-sm"
            />
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-3">
          Format: JSON ({'{'} "soal": [ ... ] {'}'}) atau CSV (type, question, option_a..option_e, answer). Tipe: pilihan_ganda, isian, benar_salah, essay. Opsi kosong tidak ditampilkan.
        </p>
        {soalList.length === 0 && (
          <p className="text-xs text-slate-600">Belum ada soal. Upload file .json atau .csv.</p>
        )}
        <ul className="space-y-1">
          {soalList.map((soal, i) => soal.groupType ? (
            <li key={`group-${soal.groupType}`} className="pt-3 pb-1 text-xs font-bold uppercase tracking-wide text-gray-500 border-b">
              {soal.groupType === 'pilihan_ganda' ? 'Pilihan Ganda' : soal.groupType === 'benar_salah' ? 'Benar / Salah' : soal.groupType === 'essay' ? 'Essay' : 'Isian'}
            </li>
          ) : (
            <li key={soal.id} className="flex items-center justify-between gap-2 bg-slate-100 px-3 py-2 text-sm">
              <div className="min-w-0 flex-1">
                <span className="mr-2 text-xs font-semibold uppercase text-slate-600">
                  {soal.type === 'pilihan_ganda' ? 'PG' : soal.type === 'benar_salah' ? 'B/S' : soal.type === 'essay' ? 'Essay' : 'Isian'}
                </span>
                <span className="break-words font-medium">{isSoalGrouped ? `${originalSoalList.indexOf(soal) + 1}. ` : `${i + 1}. `}{soal.question}</span>
              </div>
              <button
                onClick={() => toggleSoal(soal)}
                className={`px-3 py-2 text-xs font-semibold shrink-0 ${
                  activeSoalId === soal.id
                    ? 'bg-red-700 text-white hover:bg-red-800'
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                {activeSoalId === soal.id ? 'Tutup' : 'Tampilkan'}
              </button>
            </li>
          ))}
        </ul>
      </div>
      )}

      {activeTab === 'histori' && (<>
      {/* CARD: DATA */}
      <div className="mb-4 border border-slate-300 bg-white p-4">
        <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
          <h2 className="font-bold text-lg">DATA</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleExportPng}
              disabled={exporting}
              className="bg-blue-700 text-white px-4 py-2 text-sm font-semibold enabled:hover:bg-blue-800 disabled:opacity-50"
            >
              {exporting ? 'Mengekspor...' : 'Export PNG'}
            </button>
            <button onClick={() => electronAPI?.saveMatch()} className="bg-blue-700 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-800">Simpan</button>
            <button
              type="button"
              onClick={() => handleExportHistoryCsv()}
              disabled={exportingHistory}
              className="bg-blue-700 text-white px-4 py-2 text-sm font-semibold enabled:hover:bg-blue-800 enabled:active:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {exportingHistory ? 'Mengekspor...' : 'Export History CSV'}
            </button>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-gray-600 mb-1">Load Match</h3>
        <ul className="space-y-1 mb-3">
          {files.map((file) => (
            <li key={file} className="flex items-center justify-between gap-2 bg-slate-100 px-3 py-2 text-sm">
              <span className="text-xs truncate">{file}</span>
              <button onClick={() => electronAPI?.loadMatch(file)} className="px-1 py-1 text-blue-700 text-xs font-semibold hover:underline">Load</button>
            </li>
          ))}
          {files.length === 0 && <li className="text-xs text-slate-600">Belum ada backup</li>}
        </ul>

        <button
          onClick={() => electronAPI?.openDataDir()}
          className="mb-3 border border-slate-500 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Buka Lokasi Data
        </button>

        <h3 className="text-sm font-semibold text-gray-600 mb-1">History</h3>
        <div className="flex gap-2 mb-2">
          {confirmHistoryReset ? (
            <>
              <button
                onClick={() => {
                  setResettingHistory(true)
                  electronAPI?.resetHistory()
                }}
                disabled={resettingHistory || history.length === 0}
                className="bg-red-700 text-white px-3 py-2 text-xs font-semibold enabled:hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {resettingHistory ? 'Mengarsipkan...' : 'Yakin reset?'}
              </button>
              <button
                onClick={() => setConfirmHistoryReset(false)}
                disabled={resettingHistory}
                className="bg-slate-200 text-slate-700 px-3 py-2 text-xs font-semibold enabled:hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>
            </>
          ) : (
            <button
              onClick={() => setConfirmHistoryReset(true)}
              disabled={history.length === 0}
              className="bg-red-700 text-white px-3 py-2 text-xs font-semibold enabled:hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Reset History
            </button>
          )}
        </div>
        <ul className="space-y-0.5 max-h-32 overflow-y-auto">
          {history.length === 0 && <li className="text-xs text-gray-600">Belum ada history.</li>}
          {history.map((item) => {
            let text = ''
            if (item.action === 'add') text = `+${item.value} (${item.team_name})`
            else if (item.action === 'minus') text = `-${item.value} (${item.team_name})`
            else if (item.action === 'add-team') text = `Tambah Tim: ${item.team_name}`
            else if (item.action === 'delete-team') text = `Hapus Tim: ${item.team_name}`
            else text = ''
            if (!text) return null
            const timestamp = new Date(item.created_at).toLocaleString('id-ID')
            return <li key={item.id} className="text-xs text-gray-600">{text} · {timestamp}</li>
          })}
        </ul>
        <h3 className="text-sm font-semibold text-gray-600 mt-4 mb-1">Arsip History</h3>
        <ul className="space-y-1 max-h-40 overflow-y-auto" aria-label="Arsip history tersimpan">
          {historyArchives.map((archive) => (
            <li key={archive.file} className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 px-3 py-2 text-sm">
              <div className="min-w-0">
                <div className="truncate font-medium">{archive.file}</div>
                <div className="text-xs text-gray-600">
                  {archive.count == null ? 'Isi arsip tidak valid' : `${archive.count} baris`}
                  {archive.size != null && ` · ${archive.size} byte`}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleExportHistoryCsv(archive.file)}
                  disabled={exportingHistory || archive.count == null || deletingArchive !== null}
                   className="px-1 py-1 text-blue-700 text-xs font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Export CSV
                </button>
                {confirmArchiveDelete === archive.file ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleDeleteHistoryArchive(archive.file)}
                      disabled={deletingArchive === archive.file}
                      aria-label={`Hapus permanen ${archive.file}`}
                       className="px-1 py-1 text-red-700 text-xs font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingArchive === archive.file ? 'Menghapus...' : 'Ya, hapus permanen'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmArchiveDelete(null)}
                      disabled={deletingArchive === archive.file}
                       className="px-1 py-1 text-gray-700 text-xs font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Batal
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmArchiveDelete(archive.file)}
                    disabled={deletingArchive !== null}
                    aria-label={`Pilih hapus permanen ${archive.file}`}
                     className="px-1 py-1 text-red-700 text-xs font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </li>
          ))}
          {historyArchives.length === 0 && (
            <li className="text-xs text-gray-600">Belum ada arsip history.</li>
          )}
        </ul>
        {confirmArchiveDelete && (
          <p role="status" className="mt-2 text-xs text-red-800">
            Arsip {confirmArchiveDelete} akan dihapus permanen. Tidak ada salinan pemulihan.
          </p>
        )}
      </div>
      </>)}

      {activeTab === 'tampilan' && (
      /* CARD: TAMPILAN */
      <div className="mb-4 border border-slate-300 bg-white p-4">
        <h2 className="font-bold text-lg mb-3">TAMPILAN</h2>

          <div className="space-y-4 divide-y divide-slate-200 [&>div+div]:pt-4">

            {/* TEKS HEADER */}
            <div>
              <label htmlFor="control-header-text" className="mb-1 block font-semibold text-sm">Teks Header</label>
              <input
                id="control-header-text"
                type="text"
                value={headerText}
                onChange={(e) => {
                  setHeaderText(e.target.value)
                  electronAPI?.setSetting('header_text', e.target.value)
                }}
                className="border p-2 w-full text-sm"
                placeholder="Kosongkan jika tidak ingin teks header"
              />
            </div>

            <div>
              <label htmlFor="control-background-color" className="mb-1 block font-semibold text-sm">Warna Background</label>
              <input
                id="control-background-color"
                type="color"
                value={bgColor}
                onChange={(e) => {
                  setBgColor(e.target.value)
                  electronAPI?.setSetting('bg_color', e.target.value)
                }}
                className="border p-1 w-full h-9"
              />
            </div>

            <div>
              <label htmlFor="control-background-image" className="mb-1 block font-semibold text-sm">Gambar Background</label>
              <div className="flex gap-2">
                <input
                  id="control-background-image"
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const dataUrl = await readFileAsDataURL(file)
                      setBgImage(dataUrl)
                      electronAPI?.setSetting('bg_image', dataUrl)
                    }
                  }}
                  className="border p-2 text-sm flex-1"
                />
                {bgImage && (
                  <button onClick={() => {
                    setBgImage('')
                    electronAPI?.deleteSetting('bg_image')
                  }} className="bg-red-700 text-white px-3 py-2 text-sm hover:bg-red-800">Hapus</button>
                )}
              </div>
              {bgImage && <img src={bgImage} className="h-12 mt-1 object-contain" alt="preview" />}
            </div>

            {/* WARNA TEKS */}
            <div>
              <label className="block font-semibold text-sm mb-2">Warna Teks</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500">Header</label>
                  <input type="color" aria-label="Warna teks header" value={textColorHeader} onChange={(e) => { setTextColorHeader(e.target.value); electronAPI?.setSetting('text_color_header', e.target.value) }} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Nama Tim</label>
                  <input type="color" aria-label="Warna teks nama tim" value={textColorTeam} onChange={(e) => { setTextColorTeam(e.target.value); electronAPI?.setSetting('text_color_team', e.target.value) }} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Skor</label>
                  <input type="color" aria-label="Warna teks skor" value={textColorScore} onChange={(e) => { setTextColorScore(e.target.value); electronAPI?.setSetting('text_color_score', e.target.value) }} className="w-full" />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Timer</label>
                  <input type="color" aria-label="Warna teks timer" value={textColorTimer} onChange={(e) => { setTextColorTimer(e.target.value); electronAPI?.setSetting('text_color_timer', e.target.value) }} className="w-full" />
                </div>
              </div>
            </div>

            {/* UKURAN TEKS */}
            <div>
              <label className="block font-semibold text-sm mb-2">Ukuran Teks (px)</label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Header</span>
                  <input type="number" aria-label="Ukuran teks header (px)" min="1" value={fontSizeHeader}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setFontSizeHeader(v); handleSetSetting('font_size_header', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Nama Tim</span>
                  <input type="number" aria-label="Ukuran teks nama tim (px)" min="1" value={fontSizeTeam}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setFontSizeTeam(v); handleSetSetting('font_size_team', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Skor</span>
                  <input type="number" aria-label="Ukuran teks skor (px)" min="1" value={fontSizeScore}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setFontSizeScore(v); handleSetSetting('font_size_score', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Timer</span>
                  <input type="number" aria-label="Ukuran teks timer (px)" min="1" value={fontSizeTimer}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setFontSizeTimer(v); handleSetSetting('font_size_timer', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
              </div>
            </div>

            {/* TEBAL / REGULER */}
            <div>
              <label className="block font-semibold text-sm mb-2">Ketebalan Teks</label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Header</span>
                  <select aria-label="Ketebalan teks header" value={fontWeightHeader}
                    onChange={(e) => { const v = e.target.value; setFontWeightHeader(v); handleSetSetting('font_weight_header', v) }}
                    className="border p-1 text-xs w-20">
                    <option value="bold">Bold</option>
                    <option value="normal">Reguler</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Nama Tim</span>
                  <select aria-label="Ketebalan teks nama tim" value={fontWeightTeam}
                    onChange={(e) => { const v = e.target.value; setFontWeightTeam(v); handleSetSetting('font_weight_team', v) }}
                    className="border p-1 text-xs w-20">
                    <option value="bold">Bold</option>
                    <option value="normal">Reguler</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Skor</span>
                  <select aria-label="Ketebalan teks skor" value={fontWeightScore}
                    onChange={(e) => { const v = e.target.value; setFontWeightScore(v); handleSetSetting('font_weight_score', v) }}
                    className="border p-1 text-xs w-20">
                    <option value="bold">Bold</option>
                    <option value="normal">Reguler</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Timer</span>
                  <select aria-label="Ketebalan teks timer" value={fontWeightTimer}
                    onChange={(e) => { const v = e.target.value; setFontWeightTimer(v); handleSetSetting('font_weight_timer', v) }}
                    className="border p-1 text-xs w-20">
                    <option value="bold">Bold</option>
                    <option value="normal">Reguler</option>
                  </select>
                </div>
              </div>
            </div>

            {/* POSISI OFFSET */}
            <div>
              <label className="block font-semibold text-sm mb-2">Posisi Teks (offset px)</label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Header X</span>
                  <input type="number" aria-label="Posisi header X (px)" value={posHeaderX}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosHeaderX(v); handleSetSetting('pos_header_x', v) }}
                    className="border p-1 text-xs w-16" />
                  <span className="text-xs">Y</span>
                  <input type="number" aria-label="Posisi header Y (px)" value={posHeaderY}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosHeaderY(v); handleSetSetting('pos_header_y', v) }}
                    className="border p-1 text-xs w-16" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Nama Tim X</span>
                  <input type="number" aria-label="Posisi nama tim X (px)" value={posTeamX}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosTeamX(v); handleSetSetting('pos_team_x', v) }}
                    className="border p-1 text-xs w-16" />
                  <span className="text-xs">Y</span>
                  <input type="number" aria-label="Posisi nama tim Y (px)" value={posTeamY}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosTeamY(v); handleSetSetting('pos_team_y', v) }}
                    className="border p-1 text-xs w-16" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Skor X</span>
                  <input type="number" aria-label="Posisi skor X (px)" value={posScoreX}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosScoreX(v); handleSetSetting('pos_score_x', v) }}
                    className="border p-1 text-xs w-16" />
                  <span className="text-xs">Y</span>
                  <input type="number" aria-label="Posisi skor Y (px)" value={posScoreY}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosScoreY(v); handleSetSetting('pos_score_y', v) }}
                    className="border p-1 text-xs w-16" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Timer X</span>
                  <input type="number" aria-label="Posisi timer X (px)" value={posTimerX}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosTimerX(v); handleSetSetting('pos_timer_x', v) }}
                    className="border p-1 text-xs w-16" />
                  <span className="text-xs">Y</span>
                  <input type="number" aria-label="Posisi timer Y (px)" value={posTimerY}
                    onChange={(e) => { const v = parseInt(e.target.value) || 0; setPosTimerY(v); handleSetSetting('pos_timer_y', v) }}
                    className="border p-1 text-xs w-16" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-24 text-xs">Gap Tim</span>
                  <input type="number" aria-label="Jarak antar tim (px)" min="1" value={teamGap}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setTeamGap(v); handleSetSetting('team_gap', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
              </div>
            </div>

            {/* FONT */}
            <div>
              <label className="block font-semibold text-sm mb-2">Font Kustom</label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-20 text-xs">Header</span>
                  <input type="file" aria-label="Font kustom header" accept=".ttf" onChange={async (e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const dataUrl = await readFileAsDataURL(file)
                      setFontHeader(dataUrl)
                      setFontHeaderName(file.name)
                      electronAPI?.setSetting('font_header', dataUrl)
                    }
                  }} className="border p-1 text-xs flex-1" />
                  {fontHeader && (
                    <button onClick={() => {
                      setFontHeader('')
                      setFontHeaderName('')
                      electronAPI?.deleteSetting('font_header')
                    }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                  )}
                  {fontHeaderName && <span className="text-xs text-gray-500 truncate max-w-[80px]">{fontHeaderName}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-xs">Nama Tim</span>
                  <input type="file" aria-label="Font kustom nama tim" accept=".ttf" onChange={async (e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const dataUrl = await readFileAsDataURL(file)
                      setFontTeam(dataUrl)
                      setFontTeamName(file.name)
                      electronAPI?.setSetting('font_team', dataUrl)
                    }
                  }} className="border p-1 text-xs flex-1" />
                  {fontTeam && (
                    <button onClick={() => {
                      setFontTeam('')
                      setFontTeamName('')
                      electronAPI?.deleteSetting('font_team')
                    }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                  )}
                  {fontTeamName && <span className="text-xs text-gray-500 truncate max-w-[80px]">{fontTeamName}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-xs">Skor</span>
                  <input type="file" aria-label="Font kustom skor" accept=".ttf" onChange={async (e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const dataUrl = await readFileAsDataURL(file)
                      setFontScore(dataUrl)
                      setFontScoreName(file.name)
                      electronAPI?.setSetting('font_score', dataUrl)
                    }
                  }} className="border p-1 text-xs flex-1" />
                  {fontScore && (
                    <button onClick={() => {
                      setFontScore('')
                      setFontScoreName('')
                      electronAPI?.deleteSetting('font_score')
                    }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                  )}
                  {fontScoreName && <span className="text-xs text-gray-500 truncate max-w-[80px]">{fontScoreName}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-xs">Timer</span>
                  <input type="file" aria-label="Font kustom timer" accept=".ttf" onChange={async (e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const dataUrl = await readFileAsDataURL(file)
                      setFontTimer(dataUrl)
                      setFontTimerName(file.name)
                      electronAPI?.setSetting('font_timer', dataUrl)
                    }
                  }} className="border p-1 text-xs flex-1" />
                  {fontTimer && (
                    <button onClick={() => {
                      setFontTimer('')
                      setFontTimerName('')
                      electronAPI?.deleteSetting('font_timer')
                    }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                  )}
                  {fontTimerName && <span className="text-xs text-gray-500 truncate max-w-[80px]">{fontTimerName}</span>}
                </div>
              </div>
            </div>

            {/* POPUP SOAL */}
            <div>
              <label className="block font-semibold text-sm mb-2">Pengaturan Popup Soal</label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-28 text-xs">Lebar (px)</span>
                  <input type="number" aria-label="Lebar popup (px)" min="1" value={popupWidth}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setPopupWidth(v); handleSetSetting('popup_width', v) }}
                    className="border p-1 text-xs w-20" />
                  <span className="w-28 text-xs ml-2">Tinggi (px)</span>
                  <input type="number" aria-label="Tinggi popup (px)" min="1" value={popupHeight}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setPopupHeight(v); handleSetSetting('popup_height', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-28 text-xs">Ukuran Font</span>
                  <input type="number" aria-label="Ukuran font popup (px)" min="1" value={popupFontSize}
                    onChange={(e) => { const v = parseInt(e.target.value) || 1; setPopupFontSize(v); handleSetSetting('popup_font_size', v) }}
                    className="border p-1 text-xs w-20" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-28 text-xs">Font Kustom</span>
                  <input type="file" aria-label="Font kustom popup" accept=".ttf" onChange={async (e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const dataUrl = await readFileAsDataURL(file)
                      setPopupFont(dataUrl)
                      electronAPI?.setSetting('popup_font', dataUrl)
                    }
                  }} className="border p-1 text-xs flex-1" />
                  {popupFont && (
                    <button onClick={() => {
                      setPopupFont('')
                      electronAPI?.deleteSetting('popup_font')
                    }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-28 text-xs">Warna Teks</span>
                  <input type="color" aria-label="Warna teks popup" value={popupTextColor}
                    onChange={(e) => { setPopupTextColor(e.target.value); handleSetSetting('popup_text_color', e.target.value) }}
                    className="border p-1 w-12 h-8" />
                  <span className="w-28 text-xs ml-2">Warna Opsi</span>
                  <input type="color" aria-label="Warna teks opsi" value={popupOptionColor}
                    onChange={(e) => { setPopupOptionColor(e.target.value); handleSetSetting('popup_option_color', e.target.value) }}
                    className="border p-1 w-12 h-8" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-28 text-xs">Bg Badge</span>
                  <input type="color" aria-label="Warna latar badge" value={popupBadgeBgColor}
                    onChange={(e) => { setPopupBadgeBgColor(e.target.value); handleSetSetting('popup_badge_bg_color', e.target.value) }}
                    className="border p-1 w-12 h-8" />
                  <input type="number" min="0" max="100" value={popupBadgeOpacity}
                    onChange={(e) => { const v = Math.min(100, Math.max(0, parseInt(e.target.value) || 0)); setPopupBadgeOpacity(v); handleSetSetting('popup_badge_opacity', v) }}
                    className="border p-1 text-xs w-16" title="Opacity badge (%)" />
                  <span className="w-28 text-xs ml-2">Bg Opsi</span>
                  <input type="color" aria-label="Warna latar opsi" value={popupOptionBgColor}
                    onChange={(e) => { setPopupOptionBgColor(e.target.value); handleSetSetting('popup_option_bg_color', e.target.value) }}
                    className="border p-1 w-12 h-8" />
                  <input type="number" min="0" max="100" value={popupOptionBgOpacity}
                    onChange={(e) => { const v = Math.min(100, Math.max(0, parseInt(e.target.value) || 0)); setPopupOptionBgOpacity(v); handleSetSetting('popup_option_bg_opacity', v) }}
                    className="border p-1 text-xs w-16" title="Opacity opsi (%)" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-28 text-xs">Border</span>
                  <input type="color" aria-label="Warna border popup" value={popupBorderColor}
                    onChange={(e) => { setPopupBorderColor(e.target.value); handleSetSetting('popup_border_color', e.target.value) }}
                    className="border p-1 w-12 h-8" />
                  <input type="number" min="0" value={popupBorderWidth}
                    onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); setPopupBorderWidth(v); handleSetSetting('popup_border_width', v) }}
                    className="border p-1 text-xs w-16" title="Ketebalan border (px)" />
                  <label htmlFor="control-popup-shadow" className="w-28 text-xs ml-2">Shadow</label>
                  <input id="control-popup-shadow" type="checkbox" checked={popupShadow}
                    onChange={(e) => { setPopupShadow(e.target.checked); handleSetSetting('popup_shadow', e.target.checked) }}
                    className="w-4 h-4" />
                </div>
                <fieldset className="border border-slate-300 bg-slate-50 p-3">
                  <legend className="px-1 text-sm font-semibold text-slate-900">Font Badge</legend>
                  <div className="flex flex-wrap items-center gap-2">
                    <input type="file" aria-label="Font badge popup" accept=".ttf" onChange={async (e) => {
                      const file = e.target.files[0]
                      if (file) {
                        const dataUrl = await readFileAsDataURL(file)
                        setPopupFontBadge(dataUrl)
                        electronAPI?.setSetting('popup_font_badge', dataUrl)
                      }
                    }} className="min-w-0 flex-1" />
                    {popupFontBadge && <span className="text-xs text-slate-600">Font tersimpan</span>}
                    {popupFontBadge && (
                      <button onClick={() => {
                        setPopupFontBadge('')
                        electronAPI?.deleteSetting('popup_font_badge')
                      }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                    )}
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 min-[520px]:grid-cols-3">
                    <label className="text-xs text-slate-700">Ukuran font (px)
                      <input type="number" aria-label="Ukuran font badge (px)" min="1" value={popupBadgeFontSize}
                        onChange={(e) => { const v = parseInt(e.target.value) || 1; setPopupBadgeFontSize(v); handleSetSetting('popup_badge_font_size', v) }}
                        className="mt-1 w-full" />
                    </label>
                    <label className="text-xs text-slate-700">Padding X (px)
                      <input type="number" aria-label="Padding horizontal badge (px)" min="0" value={popupBadgeBgPaddingX}
                        onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); setPopupBadgeBgPaddingX(v); handleSetSetting('popup_badge_bg_padding_x', v) }}
                        className="mt-1 w-full" />
                    </label>
                    <label className="text-xs text-slate-700">Padding Y (px)
                      <input type="number" aria-label="Padding vertikal badge (px)" min="0" value={popupBadgeBgPaddingY}
                        onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); setPopupBadgeBgPaddingY(v); handleSetSetting('popup_badge_bg_padding_y', v) }}
                        className="mt-1 w-full" />
                    </label>
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
                    <label className="text-xs text-slate-700">Posisi X (px)
                      <input type="number" aria-label="Posisi badge X (px)" value={popupBadgePosX}
                        onChange={(e) => { const v = parseInt(e.target.value) || 0; setPopupBadgePosX(v); handleSetSetting('popup_badge_pos_x', v) }}
                        className="mt-1 w-full" />
                    </label>
                    <label className="text-xs text-slate-700">Posisi Y (px)
                      <input type="number" aria-label="Posisi badge Y (px)" value={popupBadgePosY}
                        onChange={(e) => { const v = parseInt(e.target.value) || 0; setPopupBadgePosY(v); handleSetSetting('popup_badge_pos_y', v) }}
                        className="mt-1 w-full" />
                    </label>
                  </div>
                </fieldset>
                <fieldset className="border border-slate-300 bg-slate-50 p-3">
                  <legend className="px-1 text-sm font-semibold text-slate-900">Font Pertanyaan</legend>
                  <div className="flex flex-wrap items-center gap-2">
                    <input type="file" aria-label="Font pertanyaan popup" accept=".ttf" onChange={async (e) => {
                      const file = e.target.files[0]
                      if (file) {
                        const dataUrl = await readFileAsDataURL(file)
                        setPopupFontQuestion(dataUrl)
                        electronAPI?.setSetting('popup_font_question', dataUrl)
                      }
                    }} className="min-w-0 flex-1" />
                    {popupFontQuestion && <span className="text-xs text-slate-600">Font tersimpan</span>}
                    {popupFontQuestion && (
                      <button onClick={() => {
                        setPopupFontQuestion('')
                        electronAPI?.deleteSetting('popup_font_question')
                      }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                    )}
                  </div>
                </fieldset>
                <fieldset className="border border-slate-300 bg-slate-50 p-3">
                  <legend className="px-1 text-sm font-semibold text-slate-900">Font Opsi</legend>
                  <div className="flex flex-wrap items-center gap-2">
                    <input type="file" aria-label="Font opsi popup" accept=".ttf" onChange={async (e) => {
                      const file = e.target.files[0]
                      if (file) {
                        const dataUrl = await readFileAsDataURL(file)
                        setPopupFontOption(dataUrl)
                        electronAPI?.setSetting('popup_font_option', dataUrl)
                      }
                    }} className="min-w-0 flex-1" />
                    {popupFontOption && <span className="text-xs text-slate-600">Font tersimpan</span>}
                    {popupFontOption && (
                      <button onClick={() => {
                        setPopupFontOption('')
                        electronAPI?.deleteSetting('popup_font_option')
                      }} className="px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</button>
                    )}
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 min-[520px]:grid-cols-3">
                    <label className="text-xs text-slate-700">Ukuran font (px)
                      <input type="number" aria-label="Ukuran font opsi (px)" min="1" value={popupOptionFontSize}
                        onChange={(e) => { const v = parseInt(e.target.value) || 1; setPopupOptionFontSize(v); handleSetSetting('popup_option_font_size', v) }}
                        className="mt-1 w-full" />
                    </label>
                    <label className="text-xs text-slate-700">Padding X (px)
                      <input type="number" aria-label="Padding horizontal opsi (px)" min="0" value={popupOptionBgPaddingX}
                        onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); setPopupOptionBgPaddingX(v); handleSetSetting('popup_option_bg_padding_x', v) }}
                        className="mt-1 w-full" />
                    </label>
                    <label className="text-xs text-slate-700">Padding Y (px)
                      <input type="number" aria-label="Padding vertikal opsi (px)" min="0" value={popupOptionBgPaddingY}
                        onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); setPopupOptionBgPaddingY(v); handleSetSetting('popup_option_bg_padding_y', v) }}
                        className="mt-1 w-full" />
                    </label>
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
                    <label className="text-xs text-slate-700">Posisi X (px)
                      <input type="number" aria-label="Posisi opsi X (px)" value={popupOptionPosX}
                        onChange={(e) => { const v = parseInt(e.target.value) || 0; setPopupOptionPosX(v); handleSetSetting('popup_option_pos_x', v) }}
                        className="mt-1 w-full" />
                    </label>
                    <label className="text-xs text-slate-700">Posisi Y (px)
                      <input type="number" aria-label="Posisi opsi Y (px)" value={popupOptionPosY}
                        onChange={(e) => { const v = parseInt(e.target.value) || 0; setPopupOptionPosY(v); handleSetSetting('popup_option_pos_y', v) }}
                        className="mt-1 w-full" />
                    </label>
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="control-popup-background-color" className="block text-xs font-semibold text-gray-500 mb-1">Background Warna Solid</label>
                  <input id="control-popup-background-color" type="color" value={popupBgColor}
                    onChange={(e) => { setPopupBgColor(e.target.value); handleSetSetting('popup_bg_color', e.target.value) }}
                    className="border p-1 w-full h-9" />
                </div>
                <div>
                  <label htmlFor="control-popup-background-image" className="block text-xs font-semibold text-gray-500 mb-1">Background Gambar</label>
                  <div className="flex gap-2">
                    <input
                      id="control-popup-background-image"
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files[0]
                        if (file) {
                          const dataUrl = await readFileAsDataURL(file)
                          setPopupBgImage(dataUrl)
                          electronAPI?.setSetting('popup_bg_image', dataUrl)
                        }
                      }}
                      className="border p-2 text-sm flex-1"
                    />
                    {popupBgImage && (
                      <button onClick={() => {
                        setPopupBgImage('')
                        electronAPI?.deleteSetting('popup_bg_image')
                      }} className="bg-red-700 text-white px-3 py-2 text-sm hover:bg-red-800">Hapus</button>
                    )}
                  </div>
                  {popupBgImage && <img src={popupBgImage} className="h-12 mt-1 object-contain" alt="preview" />}
                </div>
              </div>
            </div>

          </div>
      </div>
      )}

      </div>
        </div>
      </>)}
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/control" />} />
      <Route path="/display" element={<Display />} />
      <Route path="/control" element={<Control />} />
    </Routes>
  )
}

export default App
