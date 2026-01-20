
"use server";

import { z } from "zod";
import { getAspirationsCollection, getSettingsCollection } from "./mongodb";
import { revalidatePath } from "next/cache";
import type { Aspiration } from "./types";
import { format } from "date-fns";


function revalidateAll() {
    revalidatePath("/", "layout");
}

function docToAspiration(doc: any): Aspiration {
    if (!doc) return doc;
    const { _id, ...rest } = doc;
    
    return {
        ...rest,
        id: _id.toString(),
    } as Aspiration;
}

// --- Aspiration Logic ---

const aspirationSchema = z.object({
  aspiration: z.string().min(10, "Aspirasi minimal 10 karakter."),
});

export async function submitAspiration(formData: FormData) {
    const rawData = Object.fromEntries(formData.entries());
    const parsed = aspirationSchema.safeParse(rawData);

    if (!parsed.success) {
        return { success: false, message: parsed.error.errors.map(e => e.message).join(', ') };
    }

    try {
        const collection = await getAspirationsCollection();
        await collection.insertOne({
            aspiration: parsed.data.aspiration,
            createdAt: new Date(),
        });
        
        revalidatePath("/admin");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Gagal mengirim aspirasi:", error);
        return { success: false, message: "Terjadi kesalahan pada server." };
    }
}

export async function getAspirations(): Promise<Aspiration[]> {
    try {
        const collection = await getAspirationsCollection();
        const aspirationsFromDb = await collection.find({}).sort({ createdAt: -1 }).toArray();
        return aspirationsFromDb.map(docToAspiration);
    } catch (error) {
        console.error("Gagal mengambil aspirasi:", error);
        return [];
    }
}

export async function getTotalAspirationsCount(): Promise<number> {
    try {
        const collection = await getAspirationsCollection();
        return await collection.countDocuments();
    } catch (error) {
        console.error("Gagal mengambil jumlah aspirasi:", error);
        return 0;
    }
}


// --- Global Settings ---

async function getSetting(key: string, defaultValue: any) {
    try {
        const settings = await getSettingsCollection();
        const config = await settings.findOne({ key });
        return config ? config.value : defaultValue;
    } catch (error) {
        console.error(`Gagal mengambil pengaturan ${key}:`, error);
        return defaultValue;
    }
}

async function setSetting(key: string, value: any) {
    try {
        const settings = await getSettingsCollection();
        await settings.updateOne(
            { key },
            { $set: { value } },
            { upsert: true }
        );
        revalidateAll();
        return { success: true, newState: value };
    } catch (error) {
        console.error(`Gagal mengubah pengaturan ${key}:`, error);
        return { success: false, message: `Gagal mengubah pengaturan ${key}.` };
    }
}

export async function resetAllData() {
    try {
        const aspirations = await getAspirationsCollection();
        await aspirations.deleteMany({});
        
        revalidateAll();
        return { success: true };
    } catch (error) {
        console.error("Gagal mereset semua data:", error);
        return { success: false, message: "Gagal mereset semua data aspirasi." };
    }
}
