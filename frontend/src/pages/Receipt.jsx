import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import massBookingService from '../services/massBookingService';
import ambulanceService from '../services/ambulanceService';
import { Printer, Download, Car, Loader } from 'lucide-react';

const Receipt = () => {
  const { type, id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (type === 'mass-booking') {
          const res = await massBookingService.getMassBookingById(id);
          setData(res);
        } else if (type === 'ambulance') {
          const res = await ambulanceService.getAmbulanceRequestById(id);
          setData(res);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [type, id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="flex justify-center py-20"><Loader className="animate-spin" size={40} /></div>;
  if (!data) return <div className="text-center py-20 font-bold">Receipt not found</div>;

  const isAmbulance = type === 'ambulance';
  const pickupLoc = isAmbulance ? data.currentLocation : data.pickup;
  const dropLoc = isAmbulance ? (data.hospitalDestination || 'Nearest Hospital') : data.destination;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Controls - Hidden during print */}
      <div className="mb-8 flex justify-end gap-4 print:hidden">
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-colors shadow-lg"
        >
          <Printer size={18} />
          Print / Save as PDF
        </button>
      </div>

      {/* Printable Receipt Paper */}
      <div className="bg-white p-10 md:p-16 rounded-none sm:rounded-2xl shadow-none sm:shadow-2xl border border-zinc-200 print:shadow-none print:border-none print:p-0">
        
        {/* Header */}
        <div className="flex justify-between items-start border-b-2 border-zinc-900 pb-8 mb-8">
          <div className="flex items-center gap-3 text-zinc-900">
            <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-white">
              <Car size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight">GaadiWala</h1>
              <p className="text-zinc-500 font-medium text-sm">Official Booking Receipt</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold uppercase text-zinc-300">Invoice</h2>
            <p className="font-medium text-zinc-600 mt-1">#GW-{data._id.substring(0, 8).toUpperCase()}</p>
            <p className="text-sm text-zinc-500 mt-1">{new Date(data.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Customer & Booking Info */}
        <div className="grid grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Billed To</h3>
            <p className="font-bold text-lg text-zinc-900">{isAmbulance ? data.patientDetails?.name : data.contactDetails?.name}</p>
            <p className="text-zinc-600">{isAmbulance ? data.patientDetails?.contactPhone : data.contactDetails?.phone}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Booking Details</h3>
            <p className="text-zinc-600"><span className="font-semibold text-zinc-900">Type:</span> {isAmbulance ? `Ambulance (${data.priorityLevel})` : `Mass Booking (${data.vehicleType})`}</p>
            <p className="text-zinc-600"><span className="font-semibold text-zinc-900">Status:</span> {data.paymentStatus === 'paid' ? 'Paid & Confirmed' : 'Pending'}</p>
            <p className="text-zinc-600"><span className="font-semibold text-zinc-900">Method:</span> {data.paymentMethod || 'N/A'}</p>
          </div>
        </div>

        {/* Route Info */}
        <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 mb-10">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Journey Summary</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold text-zinc-500 mb-1">Pickup Location</p>
              <p className="font-medium text-zinc-900">{pickupLoc}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 mb-1">Destination</p>
              <p className="font-medium text-zinc-900">{dropLoc}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 mb-1">Travel Date</p>
              <p className="font-medium text-zinc-900">
                {isAmbulance ? 'Immediate Dispatch' : new Date(data.date).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 mb-1">Distance</p>
              <p className="font-medium text-zinc-900">{data.distance} km</p>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="border-t border-zinc-200 pt-8">
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-zinc-600">Subtotal</span>
            <span className="font-semibold">₹{data.estimatedFare}</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-zinc-600">Taxes & Fees</span>
            <span className="font-semibold">₹0</span>
          </div>
          <div className="flex justify-between items-center pt-4 border-t-2 border-zinc-900 text-2xl font-black text-zinc-900">
            <span>Total Paid</span>
            <span>₹{data.estimatedFare}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-zinc-200 text-center text-zinc-400 text-sm">
          <p className="font-semibold text-zinc-500 mb-1">Thank you for choosing GaadiWala.</p>
          <p>For support, contact support@gaadiwala.com or call 1800-GAADI</p>
          <p className="mt-4 print:block hidden text-xs">This is a computer generated receipt.</p>
        </div>

      </div>
      
      {/* Global Print Styles Injection */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { background: white; }
          nav, footer { display: none !important; }
          .max-w-4xl { max-w: 100% !important; padding: 0 !important; }
        }
      `}} />
    </div>
  );
};

export default Receipt;
