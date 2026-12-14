import React, { useState } from 'react'
import { Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { WrapperContent } from '@/components/WrapperContent'
import { PageMeta } from '@/components/PageMeta'
import { Button } from '@/components/ui/button'
import { Toast } from '@/components/ui/toast'
import gameNameImg from '@/assets/images/game_name.png'
import { IS_PORTFOLIO_DEMO } from '@/config/demoMode'
import { share } from '@/lib/share'
import { selectUser } from '@/slices/userSlice'
import { useSelector } from '@/store'
import '../../styles/DinoGame.css'

export const MainPage = () => {
  const user = useSelector(selectUser)
  const [isLoading, setIsLoading] = useState(false)
  const [isShareToastOpen, setIsShareToastOpen] = useState(false)
  const [shareToastKey, setShareToastKey] = useState(0)

  const handleShare = async () => {
    setShareToastKey(currentValue => currentValue + 1)
    setIsShareToastOpen(true)

    const shareUrl = window.location.origin
    setIsLoading(true)

    try {
      await share({
        title: 'Увлекательный Dino Runner от CodeStorm',
        text: 'Беги, прыгай и попробуй побить рекорд в Dino Runner',
        url: shareUrl,
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (IS_PORTFOLIO_DEMO) {
    return (
      <WrapperContent className="dino-landing">
        <PageMeta title="Dino Game" description="Игра Dino Runner" />
        <section className="dino-landing__hero" aria-labelledby="dino-demo-title">
          <div className="dino-landing__intro">
            <p className="dino-arcade__tag">CodeStorm / Аркада 01</p>
            <h1 id="dino-demo-title">Dino Game</h1>
            <p className="dino-landing__description">
              Пробеги как можно дальше. Перепрыгивай кактусы и попробуй улучшить свой результат.
            </p>
            <div className="dino-landing__actions">
              <Button size="lg" className="dino-arcade__primary" asChild>
                <Link to="/game">Играть</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="dino-arcade__secondary"
                onClick={handleShare}
                disabled={isLoading}>
                <Share2 className="h-4 w-4" aria-hidden="true" />
                {isLoading ? 'Загрузка...' : 'Поделиться игрой'}
              </Button>
            </div>
          </div>
          <svg
            className="dino-landing__art"
            viewBox="0 0 176 112"
            aria-hidden="true"
            focusable="false"
            shapeRendering="crispEdges">
            <path fill="#efb769" d="M108 12h26v26h-26z" />
            <path fill="#573e61" d="M0 94h22V80h13V64h13V52h12v12h14v16h16v14h23V80h12V62h12V49h12v14h12v16h15v33H0z" />
            <path fill="#e1edaf" d="M24 71h8v9h9v-9h9v-9h9v-9h22v20h-13v8H58v13h-7v-8h-7v8h-7V84H24z" />
            <path fill="#272131" d="M73 57h4v4h-4z" />
            <path fill="#e1edaf" d="M136 73h7v10h6V70h7v24h-7v-5h-13zM10 96h154v3H10z" />
          </svg>
        </section>

        <section className="dino-landing__notes" aria-labelledby="dino-demo-controls">
          <div>
            <h2 id="dino-demo-controls">Управление</h2>
            <p><kbd>Пробел</kbd> или <kbd>↑</kbd>, клик или касание игрового поля.</p>
          </div>
          <div>
            <h2>Портфолио-демо</h2>
            <p>Командный Canvas-проект. Игра доступна без входа; профиль, форум и лидерборд не работают в демо.</p>
          </div>
        </section>

        <Toast
          key={shareToastKey}
          open={isShareToastOpen}
          onOpenChange={setIsShareToastOpen}
          message="Спасибо что поделились игрой!"
          variant="success"
        />
      </WrapperContent>
    )
  }

  return (
    <WrapperContent className="max-w-[600px] items-center justify-center text-center">
      <PageMeta title="Dino Game" description="Игра Dino Runner" />

      <img
        src={gameNameImg}
        alt="Dino Game Logo"
        className="max-w-full h-auto w-[300px] object-contain mb-3"
        loading="lazy"
      />

      <h1>
        Dino Game
        <br />
        <span className="text-2xl">командный SPA-проект</span>
      </h1>

      {user && <h3>Привет, {user.first_name}!</h3>}

      {IS_PORTFOLIO_DEMO && (
        <p className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          Портфолио-демо: Canvas-игра доступна без авторизации. Профиль, форум и лидерборд
          отключены, поскольку серверная VM больше недоступна.
        </p>
      )}

      <p>
        Перед вами клиентское SPA-приложение с 2D-игрой на Canvas, авторизацией, профилем
        пользователя, лидербордом и форумом.
      </p>
      <p>
        Проект разрабатывается командой в рамках учебного курса и ориентирован на реальные практики
        командной frontend/backend-разработки.
      </p>

      <Toast
        key={shareToastKey}
        open={isShareToastOpen}
        onOpenChange={setIsShareToastOpen}
        message="Спасибо что поделились игрой!"
        variant="success"
      />

      <div className="flex flex-wrap items-center justify-center gap-3">
        {!user && !IS_PORTFOLIO_DEMO && (
          <Button size="lg" variant="outline" asChild>
            <Link to="/login">Войти</Link>
          </Button>
        )}

        {(user || IS_PORTFOLIO_DEMO) && (
          <Button size="lg" asChild>
            <Link to="/game">Играть</Link>
          </Button>
        )}

        <Button size="lg" variant="secondary" onClick={handleShare} disabled={isLoading}>
          <Share2 className="h-4 w-4" />
          {isLoading ? 'Загрузка...' : 'Поделиться игрой'}
        </Button>
      </div>
    </WrapperContent>
  )
}
