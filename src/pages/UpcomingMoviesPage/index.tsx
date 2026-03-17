import MovieCard from '@/components/common/MovieCard';
import ShowtimeScheduleModal from '@/components/ShowtimeScheduleModal';
import { useListUpComingMovies } from '@/hooks/Movies/useListUpComingMovies';
import Layout from '@/layout';
import { useState } from 'react';

const UpcomingMoviesPage = () => {
  const [openShowtime, setOpenShowtime] = useState(false);
  const { movies = [], isErrorMovie, isLoadingMovie } = useListUpComingMovies();

  if (isErrorMovie) return <div>Lỗi tải dữ liệu</div>;

  const handleBooking = () => {
    setOpenShowtime(true);
  };

  return (
    <Layout>
      <div>
        <div className='pt-[40px] mb-[25px] md:pt-[55px] lg:pt-[40px] lg:mb-[35px]'>
          <h2 className='tracking-tight uppercase font-bold font-saira text-[25px] md:text-[32px] lg:text-[24px]'>
            phim sắp chiếu
          </h2>
        </div>

        {isLoadingMovie ? (
          <p>Đang tải dữ liệu...</p>
        ) : (
          <div>
            <MovieCard movies={movies} isShowOnlyBookBtn onBooking={handleBooking} isShowGenre />
          </div>
        )}

        <ShowtimeScheduleModal isModalOpen={openShowtime} setIsModalOpen={setOpenShowtime} />
      </div>
    </Layout>
  );
};

export default UpcomingMoviesPage;
