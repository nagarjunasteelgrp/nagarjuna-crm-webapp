'use client'
import React, { useEffect, useState } from 'react';
import { RowData } from '../component/ContactType';
import { useAppDispatch } from '@/lib/store';
import { getUser } from '@/lib/features/auth/authSlice';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import SalespersonPage from './SalespersonPage';
import EditSalesperson from './EditSalesperson';

const Page = () => {
    const [contact, setContact] = useState<RowData[] | null>(null);
    const [id, setID] = useState<number>(-1);
    const [pagination, setPagination] = useState<number>(0);
    const dispatch = useAppDispatch()
    const searchParams = useSearchParams();
    const router = useRouter();
    const queryID = searchParams.get('ids');

    useEffect(() => {
        if (!queryID) {
            setID(-1)
        }
    }, [queryID]);

    useEffect(() => {
        router.push('/salesperson')
    }, [])


    const handelOnSet = (id: number, data: RowData[]) => {
        setID(id);
        setContact(data);
        if (id !== -1) {
            dispatch(getUser())
            router.push('/salesperson?ids=1')
        }
        if (id === -1) {
            router.push('/salesperson')
        }
    };


    return (
        <>
            {id === -1 ? (
                <SalespersonPage handelOnSet={handelOnSet} pagination={pagination} setPagination={setPagination} />
            ) : (
                <EditSalesperson handelOnSet={handelOnSet} contact={contact} />
            )}
        </>
    );
};

export default Page;
