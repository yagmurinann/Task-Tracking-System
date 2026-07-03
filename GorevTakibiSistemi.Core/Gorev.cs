namespace GorevTakibiSistemi.Core;

public class Gorev
{
    public int Id {get; set; }
    public string baslik {get; set; } = string.Empty;
    public string aciklama {get; set; } =string.Empty;
    public string Durum { get; set; } = "Todo"; // Todo, InProgress, Done
    public string Oncelik { get; set; } = "Orta"; // Dusuk, Orta, Yuksek
    public DateTime OlusturmaTarihi { get; set; } = DateTime.Now;

}
