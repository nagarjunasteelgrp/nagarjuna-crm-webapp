'use client'
import React, { useEffect, useState } from 'react';
import { RowData } from '../component/ContactType';
import EditContact from '@/app/contact/EditContact';
import ContactsPage from '@/app/contact/ContactsPage';
import { useAppDispatch } from '@/lib/store';
import { getUser } from '@/lib/features/auth/authSlice';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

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
        router.push('/contact')
    }, [])


    const handelOnSet = (id: number, data: RowData[]) => {
        setID(id);
        setContact(data);
        if (id !== -1) {
            dispatch(getUser())
            router.push('/contact?ids=1')
        }
        if (id === -1) {
            router.push('/contact')
        }
    };


    return (
        <>
            {id === -1 ? (
                <ContactsPage handelOnSet={handelOnSet} pagination={pagination} setPagination={setPagination} />
            ) : (
                <EditContact handelOnSet={handelOnSet} contact={contact} />
            )}
        </>
    );
};

export default Page;
