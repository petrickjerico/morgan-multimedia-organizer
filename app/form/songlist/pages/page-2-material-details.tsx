import FormDatePicker from '@/components/form/date-picker';
import { FormGroupSelect, FormSelect } from '@/components/form/select';
import FormTimePicker from '@/components/form/time-picker';
import { H3Text, MutedText } from '@/components/typography';
import { Select } from '@/components/ui/select';
import { STUB_CHOIR_NAMES, STUB_GROUPED_CHOIR_NAMES } from '@/lib/stubs/form';
import React from "react";

export default function SonglistMaterialDetailsFormPage() {

  const choirGroups = STUB_GROUPED_CHOIR_NAMES.map(
    g => ({
      label: g.group,
      items: g.names.map(
        name => ({ value: name, label: name })
      )
    })
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-left text-left">
        <H3Text>Bahan</H3Text>
        <MutedText>Masukkan informasi mengenai bahan dan tambahkan media</MutedText>
      </div>
      <div className='flex flex-col gap-6'>
        <FormDatePicker label={'Tanggal misa'} id={'date'} placeholder='Pilih tanggal' required />
        <FormTimePicker label={'Waktu misa'} id={'time'} required />
        <FormGroupSelect
          required
          label={'Kor'}
          id={'material'}
          placeholder={'Pilih kor'}
          itemGroups={choirGroups}
        />
      </div>
    </div>
  );
};
