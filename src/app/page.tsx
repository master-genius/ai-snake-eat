import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-center">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">贪吃蛇游戏</h1>
          <p className="text-xl text-center mb-8 text-gray-600">使用 Next.js 和 Tailwind CSS 构建</p>
          
          <Link 
            href="/game"
            className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition text-lg"
          >
            开始游戏
          </Link>
        </div>
        
        <div className="mt-12 p-6 bg-white rounded-xl shadow-md max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">游戏说明</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li>使用方向键或 <kbd className="px-2 py-1 bg-gray-100 rounded">WASD</kbd> 控制蛇的移动</li>
            <li>空格键暂停/继续游戏</li>
            <li>吃到红色食物可以增加分数</li>
            <li>避免撞到墙壁或自己的身体</li>
          </ul>
        </div>
      </main>
      
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <p className="text-gray-600">使用 Next.js 和 TypeScript 构建的贪吃蛇游戏</p>
      </footer>
    </div>
  );
}
