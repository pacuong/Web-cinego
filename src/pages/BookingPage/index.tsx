import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import BookingInfoPanel from '@/components/BookingInfoPanel';
import SeatCinema from '@/components/Seat';
import { rows } from '@/constants/seat';
import Layout from '@/layout';
import { useState } from 'react';
import { useBookingStore } from '@/stores/bookingStore';

const BookingPage = () => {
  //TODO: Lấy danh sách ghế đã chọn từ store
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const { movie, selectedShowtime, resetBooking } = useBookingStore((s) => ({
    movie: s.movie,
    selectedShowtime: s.selectedShowtime,
    resetBooking: s.resetBooking,
  }));

  const ticketCount = selectedSeats.length;
  // TODO: Lấy giá vé từ backend hoặc cấu hình
  const pricePerTicket = 75000;
  const totalPrice = ticketCount * pricePerTicket;

  return (
    <Layout>
      <div className='px-auto mt-10'>
        <h2 className='text-[22px] font-bold'>Chọn ghế</h2>

        <div className='lg:flex lg:gap-5'>
          <div className='lg:w-[68%]'>
            <SeatCinema
              rows={rows}
              selectedSeats={selectedSeats}
              setSelectedSeats={setSelectedSeats}
            />
          </div>

          <div className='mt-15 lg:m-0'>
            {movie && selectedShowtime && (
              <BookingInfoPanel
                posterUrl={movie.posterUrl}
                title={movie.title}
                releaseDate={movie.releaseDate}
                time={selectedShowtime.time}
                selectedSeats={selectedSeats}
                ticketCount={ticketCount}
                totalPrice={totalPrice}
                onReset={() => {
                  setSelectedSeats([]);
                  resetBooking();
                }}
              />
            )}
          </div>
        </div>

        <div className='my-15 bg-[#d8caa0] px-10 py-6 flex items-center justify-between text-black font-mont'>
          <button className='booking-btn'>
            <FaArrowLeft />
            <span>Đổi suất chiếu</span>
          </button>

          <button className='booking-btn'>
            <FaArrowRight />
            <span>Tiếp tục</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default BookingPage;
