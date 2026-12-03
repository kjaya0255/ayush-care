import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDoctorStore } from '../../stores/doctorStore';
import { StateEmblem } from '../../components/shared/KioskHeader';
import KioskButton from '../../components/ui/KioskButton';
import { UserCircle, Lock, Stethoscope } from 'lucide-react';

const DoctorLogin: FC = () => {
  const navigate = useNavigate();
  const login = useDoctorStore((s) => s.login);
  const [credentials, setCredentials] = useState({ id: '', pin: '' });
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!credentials.id || !credentials.pin) {
      setError('Please enter both ID and PIN');
      return;
    }

    // Demo authentication
    if (credentials.pin.length >= 4) {
      login(`Dr. ${credentials.id}`, credentials.id);
      navigate('/doctor/queue');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <StateEmblem size={80} />
          <h1 className="text-4xl font-bold text-gray-900 mt-6 mb-2">
            Physician Review Station
          </h1>
          <p className="text-xl text-gray-600">AYUSH-Care MediKiosk</p>
        </div>

        <div className="bg-white rounded-3xl border-4 border-blue-200 shadow-xl p-8 space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <Stethoscope className="w-10 h-10 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Doctor Login</h2>
          </div>

          {error && (
            <div className="bg-red-100 border-2 border-red-400 rounded-xl p-4 text-red-800 text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-2">
              <UserCircle className="w-5 h-5 inline mr-2" />
              Doctor ID
            </label>
            <input
              type="text"
              value={credentials.id}
              onChange={(e) => setCredentials({ ...credentials, id: e.target.value })}
              placeholder="Enter your doctor ID"
              className="w-full border-3 border-gray-300 rounded-xl px-4 py-3 text-lg focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-2">
              <Lock className="w-5 h-5 inline mr-2" />
              PIN
            </label>
            <input
              type="password"
              value={credentials.pin}
              onChange={(e) => setCredentials({ ...credentials, pin: e.target.value })}
              placeholder="Enter your PIN"
              maxLength={6}
              className="w-full border-3 border-gray-300 rounded-xl px-4 py-3 text-lg text-center tracking-widest focus:border-blue-500 focus:outline-none"
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            />
          </div>

          <KioskButton size="lg" fullWidth onClick={handleLogin}>
            Login to EMR
          </KioskButton>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Demo Mode: Any ID + 4-digit PIN
            </p>
          </div>
        </div>

        <p className="text-center text-gray-500 text-sm">
          ABDM HL7 FHIR R4 Compliant • DPDP Act 2023
        </p>
      </div>
    </div>
  );
};

export default DoctorLogin;
