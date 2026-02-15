import React from 'react';

const LaundryPage = () => {
  return (
    <div className="min-h-screen bg-blue-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">클로 세탁소</h1>
          <nav>
            <ul className="flex space-x-6 font-medium">
              <li><a href="#services" className="hover:text-blue-500">서비스</a></li>
              <li><a href="#pricing" className="hover:text-blue-500">가격표</a></li>
              <li><a href="#contact" className="hover:text-blue-500">문의하기</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 px-4 text-center">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">깨끗함의 시작, 클로 세탁소</h2>
          <p className="text-xl mb-8 opacity-90">군주님의 소중한 옷을 새 옷처럼 깨끗하게 관리해 드립니다.</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg">
            지금 예약하기
          </button>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">제공 서비스</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border rounded-2xl hover:shadow-xl transition text-center bg-blue-50 border-blue-100">
              <div className="text-4xl mb-4">👔</div>
              <h4 className="text-xl font-bold mb-2">드라이클리닝</h4>
              <p className="text-gray-600">특수 용제로 옷감 손상 없이 찌든 때만 쏙 제거합니다.</p>
            </div>
            <div className="p-8 border rounded-2xl hover:shadow-xl transition text-center bg-blue-50 border-blue-100">
              <div className="text-4xl mb-4">🏠</div>
              <h4 className="text-xl font-bold mb-2">이불/커튼 세탁</h4>
              <p className="text-gray-600">집에서 하기 힘든 대형 세탁물도 완벽하게 살균 세탁합니다.</p>
            </div>
            <div className="p-8 border rounded-2xl hover:shadow-xl transition text-center bg-blue-50 border-blue-100">
              <div className="text-4xl mb-4">👟</div>
              <h4 className="text-xl font-bold mb-2">운동화 세탁</h4>
              <p className="text-gray-600">손세탁으로 구석구석 깨끗하게, 건조까지 뽀송하게 해드립니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="contact" className="py-20 px-4 bg-gray-100">
        <div className="container mx-auto max-w-2xl text-center">
          <h3 className="text-3xl font-bold mb-6">궁금한 점이 있으신가요?</h3>
          <p className="text-gray-600 mb-8">언제든 문의해 주시면 친절하게 상담해 드리겠습니다.</p>
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <p className="text-xl font-bold mb-2">📞 010-1234-5678</p>
            <p className="text-gray-600">서울시 어딘가 클로구 세탁동 123-45</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <p>&copy; 2026 클로 세탁소. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LaundryPage;
