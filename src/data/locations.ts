export interface DivisionData {
  name: string;
  nameBn: string;
  districts: {
    name: string;
    nameBn: string;
    upazilas: string[];
  }[];
}

export const BD_DIVISIONS: DivisionData[] = [
  {
    name: 'Dhaka',
    nameBn: 'ঢাকা',
    districts: [
      {
        name: 'Dhaka City / District',
        nameBn: 'ঢাকা জেলা / সিটি',
        upazilas: ['Mirpur', 'Dhanmondi', 'Gulshan', 'Banani', 'Uttara', 'Mohammadpur', 'Badda', 'Motijheel', 'Old Dhaka', 'Khilgaon', 'Savar', 'Dhamrai', 'Keraniganj'],
      },
      {
        name: 'Gazipur',
        nameBn: 'গাজীপুর',
        upazilas: ['Gazipur Sadar', 'Kaliakair', 'Kapasia', 'Sreepur', 'Kaliganj', 'Tongi'],
      },
      {
        name: 'Narayanganj',
        nameBn: 'নারায়ণগঞ্জ',
        upazilas: ['Narayanganj Sadar', 'Araihazar', 'Bandar', 'Rupganj', 'Sonargaon'],
      },
      {
        name: 'Tangail',
        nameBn: 'টাঙ্গাইল',
        upazilas: ['Tangail Sadar', 'Delduar', 'Ghatail', 'Gopalpur', 'Madhupur', 'Mirzapur', 'Nagarpur', 'Sakhipur'],
      },
    ],
  },
  {
    name: 'Chittagong',
    nameBn: 'চট্টগ্রাম',
    districts: [
      {
        name: 'Chittagong City / District',
        nameBn: 'চট্টগ্রাম জেলা / সিটি',
        upazilas: ['Panchlaish', 'Kotwali', 'Halishahar', 'Agrabad', 'Khulshi', 'Chandgaon', 'Hathazari', 'Sitakunda', 'Patiya'],
      },
      {
        name: 'Cox\'s Bazar',
        nameBn: 'কক্সবাজার',
        upazilas: ['Cox\'s Bazar Sadar', 'Chakaria', 'Teknaf', 'Ukhiya', 'Ramu', 'Maheshkhali'],
      },
      {
        name: 'Comilla',
        nameBn: 'কুমিল্লা',
        upazilas: ['Comilla Sadar', 'Barura', 'Chandina', 'Chauddagram', 'Daudkandi', 'Debidwar', 'Homna', 'Laksam'],
      },
    ],
  },
  {
    name: 'Rajshahi',
    nameBn: 'রাজশাহী',
    districts: [
      {
        name: 'Rajshahi Sadar',
        nameBn: 'রাজশাহী সদর',
        upazilas: ['Boalia', 'Motihar', 'Rajpara', 'Shah Makhdum', 'Godagari', 'Paba', 'Bagmara'],
      },
      {
        name: 'Bogra',
        nameBn: 'বগুড়া',
        upazilas: ['Bogra Sadar', 'Adamdighi', 'Dhunat', 'Gabtali', 'Kahaloo', 'Nandigram', 'Shibganj'],
      },
    ],
  },
  {
    name: 'Khulna',
    nameBn: 'খুলনা',
    districts: [
      {
        name: 'Khulna Sadar',
        nameBn: 'খুলনা সদর',
        upazilas: ['Kotwali', 'Sonadanga', 'Khalishpur', 'Daulatpur', 'Dumuria', 'Rupsha'],
      },
      {
        name: 'Jessore',
        nameBn: 'যশোর',
        upazilas: ['Jessore Sadar', 'Abhaynagar', 'Bagherpara', 'Chaugachha', 'Jhikargachha', 'Keshabpur', 'Manirampur'],
      },
    ],
  },
  {
    name: 'Sylhet',
    nameBn: 'সিলেট',
    districts: [
      {
        name: 'Sylhet Sadar',
        nameBn: 'সিলেট সদর',
        upazilas: ['Kotwali', 'Shah Paran', 'Beanibazar', 'Golapganj', 'Fenchuganj', 'Zakiganj'],
      },
    ],
  },
  {
    name: 'Barishal',
    nameBn: 'বরিশাল',
    districts: [
      {
        name: 'Barishal Sadar',
        nameBn: 'বরিশাল সদর',
        upazilas: ['Kotwali', 'Agailjhara', 'Babuganj', 'Bakerganj', 'Banaripara', 'Gournadi'],
      },
    ],
  },
  {
    name: 'Rangpur',
    nameBn: 'রংপুর',
    districts: [
      {
        name: 'Rangpur Sadar',
        nameBn: 'রংপুর সদর',
        upazilas: ['Kotwali', 'Badarganj', 'Gangachara', 'Kaunia', 'Mithapukur', 'Pirgachha'],
      },
    ],
  },
  {
    name: 'Mymensingh',
    nameBn: 'ময়মনসিংহ',
    districts: [
      {
        name: 'Mymensingh Sadar',
        nameBn: 'ময়মনসিংহ সদর',
        upazilas: ['Kotwali', 'Bhaluka', 'Fulbaria', 'Gaffargaon', 'Gauripur', 'Ishwarganj', 'Muktagachha', 'Trishal'],
      },
    ],
  },
];
